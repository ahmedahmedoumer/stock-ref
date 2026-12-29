<?php

namespace App\Http\Middleware;

use App\Models\UserActivity;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;

class TrackUserActivity
{
    /**
     * Handle an incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure  $next
     * @return mixed
     */
    public function handle(Request $request, Closure $next)
    {
        $response = $next($request);

        // Only track authenticated users
        if (Auth::check()) {
            $user = Auth::user();
            $userAgent = $request->userAgent();
            $ipAddress = $request->ip();
            
            // Get token ID if available (check if it's not a TransientToken)
            $tokenId = null;
            try {
                $token = $user->token();
                if ($token) {
                    // Check if token is transient (TransientToken doesn't have id property)
                    $tokenClass = get_class($token);
                    $isTransient = ($tokenClass === 'Laravel\Passport\TransientToken') || 
                                   (method_exists($token, 'transient') && $token->transient());
                    
                    if (!$isTransient && property_exists($token, 'id')) {
                        // It's a regular token with id property
                        $tokenId = $token->id;
                    }
                }
            } catch (\Exception $e) {
                // If there's any error accessing token, just continue without token_id
                $tokenId = null;
            }

            // Parse user agent
            $deviceInfo = $this->parseUserAgent($userAgent);
            
            // Get location (simplified - you can integrate with a geolocation service)
            $location = $this->getLocation($ipAddress);

            // Update or create user activity
            UserActivity::updateOrCreate(
                [
                    'user_id' => $user->id,
                    'token_id' => $tokenId,
                ],
                [
                    'ip_address' => $ipAddress,
                    'user_agent' => $userAgent,
                    'device_type' => $deviceInfo['device_type'],
                    'browser' => $deviceInfo['browser'],
                    'browser_version' => $deviceInfo['browser_version'],
                    'platform' => $deviceInfo['platform'],
                    'location' => $location,
                    'action' => $this->getActionFromRoute($request),
                    'route' => $request->path(),
                    'last_activity' => now(),
                    'is_active' => 1,
                ]
            );

            // Update user's last activity timestamp
            $user->last_activity_at = now();
            $user->save();
        }

        return $response;
    }

    /**
     * Parse user agent string to extract device information
     */
    private function parseUserAgent($userAgent)
    {
        $deviceType = 'desktop';
        $browser = 'Unknown';
        $browserVersion = '';
        $platform = 'Unknown';

        if (empty($userAgent)) {
            return [
                'device_type' => $deviceType,
                'browser' => $browser,
                'browser_version' => $browserVersion,
                'platform' => $platform,
            ];
        }

        // Detect device type
        if (preg_match('/(tablet|ipad|playbook)|(android(?!.*mobile))/i', $userAgent)) {
            $deviceType = 'tablet';
        } elseif (preg_match('/mobile|iphone|ipod|android|blackberry|opera|mini|windows\sce|palm|smartphone|iemobile/i', $userAgent)) {
            $deviceType = 'mobile';
        }

        // Detect browser
        if (preg_match('/MSIE|Trident/i', $userAgent)) {
            $browser = 'Internet Explorer';
            if (preg_match('/MSIE\s+(\d+)/i', $userAgent, $matches)) {
                $browserVersion = $matches[1];
            }
        } elseif (preg_match('/Edge/i', $userAgent)) {
            $browser = 'Microsoft Edge';
            if (preg_match('/Edge\/(\d+)/i', $userAgent, $matches)) {
                $browserVersion = $matches[1];
            }
        } elseif (preg_match('/Chrome/i', $userAgent)) {
            $browser = 'Chrome';
            if (preg_match('/Chrome\/(\d+)/i', $userAgent, $matches)) {
                $browserVersion = $matches[1];
            }
        } elseif (preg_match('/Firefox/i', $userAgent)) {
            $browser = 'Firefox';
            if (preg_match('/Firefox\/(\d+)/i', $userAgent, $matches)) {
                $browserVersion = $matches[1];
            }
        } elseif (preg_match('/Safari/i', $userAgent) && !preg_match('/Chrome/i', $userAgent)) {
            $browser = 'Safari';
            if (preg_match('/Version\/(\d+)/i', $userAgent, $matches)) {
                $browserVersion = $matches[1];
            }
        } elseif (preg_match('/Opera|OPR/i', $userAgent)) {
            $browser = 'Opera';
            if (preg_match('/(?:Opera|OPR)\/(\d+)/i', $userAgent, $matches)) {
                $browserVersion = $matches[1];
            }
        }

        // Detect platform
        if (preg_match('/windows|win32|win64/i', $userAgent)) {
            $platform = 'Windows';
        } elseif (preg_match('/macintosh|mac os x/i', $userAgent)) {
            $platform = 'macOS';
        } elseif (preg_match('/linux/i', $userAgent)) {
            $platform = 'Linux';
        } elseif (preg_match('/android/i', $userAgent)) {
            $platform = 'Android';
        } elseif (preg_match('/iphone|ipad|ipod/i', $userAgent)) {
            $platform = 'iOS';
        }

        return [
            'device_type' => $deviceType,
            'browser' => $browser,
            'browser_version' => $browserVersion,
            'platform' => $platform,
        ];
    }

    /**
     * Get location from IP address (simplified - you can integrate with a geolocation API)
     */
    private function getLocation($ipAddress)
    {
        // For now, return a placeholder
        // You can integrate with services like ipapi.co, ip-api.com, or maxmind
        // Example: return $this->getLocationFromAPI($ipAddress);
        return 'Unknown';
    }

    /**
     * Get action type from route
     */
    private function getActionFromRoute(Request $request)
    {
        $path = $request->path();
        $method = $request->method();

        if (Str::contains($path, 'login')) {
            return 'login';
        } elseif (Str::contains($path, 'logout')) {
            return 'logout';
        } elseif ($method === 'POST' && Str::contains($path, 'create')) {
            return 'create';
        } elseif ($method === 'PUT' || $method === 'PATCH') {
            return 'update';
        } elseif ($method === 'DELETE') {
            return 'delete';
        } else {
            return 'view';
        }
    }
}
