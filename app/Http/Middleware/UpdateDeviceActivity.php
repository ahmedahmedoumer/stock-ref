<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Session;
use App\Models\UserDevice;

class UpdateDeviceActivity
{
    /**
     * Handle an incoming request.
     * Update the last_activity timestamp for the user's device
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure  $next
     * @return mixed
     */
    public function handle(Request $request, Closure $next)
    {
        if (Auth::check()) {
            try {
                $user = Auth::user();
                
                // Try to get session ID (may not be available in API routes)
                $sessionId = null;
                try {
                    $sessionId = session()->getId();
                } catch (\Exception $e) {
                    // Session not available in API routes, continue with token-based tracking
                    $sessionId = null;
                }
                
                // Get token ID if using Passport
                $tokenId = null;
                try {
                    $token = $user->token();
                    if ($token && method_exists($token, 'id')) {
                        $tokenId = (string)$token->id;
                    }
                } catch (\Exception $e) {
                    // Token not available or is transient
                    $tokenId = null;
                }

                // Only update if we have either session_id or token_id
                if ($sessionId || $tokenId) {
                    // Build the query to find the device
                    $query = UserDevice::where('user_id', $user->id)
                        ->where('is_active', 1);

                    if ($sessionId) {
                        $query->where('session_id', $sessionId);
                    } elseif ($tokenId) {
                        $query->where('token_id', $tokenId);
                    }

                    // Update last_activity if device exists
                    $updated = $query->update(['last_activity' => now()]);
                    
                    // If no device was found and updated, try to create/activate it
                    // This handles cases where device wasn't tracked during login
                    if ($updated === 0) {
                        // Try to find inactive device and reactivate it, or create new one
                        $inactiveQuery = UserDevice::where('user_id', $user->id);
                        if ($sessionId) {
                            $inactiveQuery->where('session_id', $sessionId);
                        } elseif ($tokenId) {
                            $inactiveQuery->where('token_id', $tokenId);
                        }
                        
                        $inactiveDevice = $inactiveQuery->first();
                        if ($inactiveDevice) {
                            // Reactivate existing device
                            $inactiveDevice->update([
                                'is_active' => 1,
                                'last_activity' => now()
                            ]);
                        } else {
                            // Device doesn't exist, but we can't create it here without device info
                            // This should be handled by the login process, but log it for debugging
                            \Log::warning('UpdateDeviceActivity: Device not found for user ' . $user->id . ' | Session: ' . ($sessionId ?? 'N/A') . ' | Token: ' . ($tokenId ?? 'N/A'));
                        }
                    }
                }
            } catch (\Exception $e) {
                // Silently fail to not break the request
                // Log error if needed: \Log::error('UpdateDeviceActivity error: ' . $e->getMessage());
            }
        }

        return $next($request);
    }
}
