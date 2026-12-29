<?php
namespace App\Http\Controllers;

use App\Http\Controllers\BaseController;
use App\Models\User;
use App\Models\UserActivity;
use App\Models\UserDevice;
use App\Models\IpHistory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Session;
use Illuminate\Support\Str;

class AuthController extends BaseController
{

    //--------------- Function Login ----------------\\

    public function getAccessToken(Request $request)
    {
        $request->validate([
            'email' => 'required',
            'password' => 'required',
        ]);

        $credentials = request(['email', 'password']);
        $ipAddress = $request->ip();
        $userAgent = $request->userAgent();

        if (Auth::attempt($credentials)) {
            $userStatus = Auth::User()->statut;
            if ($userStatus === 0) {
                // Track failed login attempt (inactive account)
                $this->trackFailedLogin($request->email, $ipAddress, $userAgent, 'Account inactive');
                return response()->json([
                    'message' => 'This user not active',
                    'status' => 'NotActive',
                ]);
            }

        } else {
            // Track failed login attempt
            $this->trackFailedLogin($request->email, $ipAddress, $userAgent, 'Invalid credentials');
            return response()->json([
                'message' => 'Incorrect Login',
                'status' => false,
            ]);
        }

        $user = auth()->user();
        $tokenResult = $user->createToken('Access Token');
        $token = $tokenResult->token;
        $this->setCookie('Stocky_token', $tokenResult->accessToken);

        // Update user's last seen and activity timestamps
        $user->last_seen_at = now();
        $user->last_activity_at = now();
        $user->save();

        // Track login activity
        $this->trackActivity($user, $request, $tokenResult->token->id, 'login');

        // Track IP history
        $this->trackIpHistory($user, $request);

        // Track device using session ID and token ID
        // Make sure token ID is available
        $tokenId = $tokenResult->token->id ?? null;
        if ($tokenId) {
            $this->trackDevice($user, $request, $tokenId);
        } else {
            \Log::warning('Login: token ID is null for user ' . $user->id);
        }

        return response()->json([
            'Stocky_token' => $tokenResult->accessToken,
            'username' => Auth::User()->username,
            'status' => true,
        ]);
    }

    //--------------- Function Logout ----------------\\

    public function logout(Request $request)
    {
        if (Auth::check()) {
            $user = Auth::user();
            $token = $user->token();
            
            // Track logout activity
            if ($token) {
                $this->trackActivity($user, $request, $token->id, 'logout');
            }
            
            // Deactivate device session
            $this->deactivateDevice($user, $request, $token ? $token->id : null);
            
            $token->revoke();
            $this->destroyCookie('Stocky_token');
            return response()->json('success');
        }

    }

    //--------------- Track User Activity ----------------\\

    private function trackActivity($user, Request $request, $tokenId, $action)
    {
        $userAgent = $request->userAgent();
        $ipAddress = $request->ip();
        $deviceInfo = $this->parseUserAgent($userAgent);
        $locationData = $this->getLocationData($ipAddress);

        // Check for suspicious location
        $isSuspicious = $this->checkSuspiciousLocation($user, $locationData);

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
                'location' => $locationData['location_string'],
                'country' => $locationData['country'],
                'region' => $locationData['region'],
                'city' => $locationData['city'],
                'isp' => $locationData['isp'],
                'is_suspicious_location' => $isSuspicious,
                'action' => $action,
                'route' => $request->path(),
                'last_activity' => now(),
                'is_active' => $action === 'login' ? 1 : 0,
            ]
        );

        // Update user's last activity timestamp
        if ($action === 'login') {
            $user->last_activity_at = now();
            $user->save();
        }
    }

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

        if (preg_match('/(tablet|ipad|playbook)|(android(?!.*mobile))/i', $userAgent)) {
            $deviceType = 'tablet';
        } elseif (preg_match('/mobile|iphone|ipod|android|blackberry|opera|mini|windows\sce|palm|smartphone|iemobile/i', $userAgent)) {
            $deviceType = 'mobile';
        }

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
        } elseif (preg_match('/Brave/i', $userAgent)) {
            $browser = 'Brave';
            if (preg_match('/Chrome\/(\d+)/i', $userAgent, $matches)) {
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
     * Get location data from IP address
     * Returns array with country, region, city, isp, and location_string
     */
    private function getLocationData($ipAddress)
    {
        // Skip local/private IPs
        if (!filter_var($ipAddress, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE)) {
            return [
                'country' => null,
                'region' => null,
                'city' => null,
                'isp' => null,
                'location_string' => 'Local Network',
            ];
        }

        try {
            // Try to get location from IP using ip-api.com (free, no API key required)
            $url = "http://ip-api.com/json/{$ipAddress}?fields=status,message,country,regionName,city,isp,query";
            $response = @file_get_contents($url);
            
            if ($response) {
                $data = json_decode($response, true);
                
                if ($data && isset($data['status']) && $data['status'] === 'success') {
                    $locationParts = array_filter([
                        $data['city'] ?? null,
                        $data['regionName'] ?? null,
                        $data['country'] ?? null,
                    ]);
                    
                    return [
                        'country' => $data['country'] ?? null,
                        'region' => $data['regionName'] ?? null,
                        'city' => $data['city'] ?? null,
                        'isp' => $data['isp'] ?? null,
                        'location_string' => !empty($locationParts) ? implode(', ', $locationParts) : 'Unknown',
                    ];
                }
            }
        } catch (\Exception $e) {
            \Log::warning('Failed to get location for IP ' . $ipAddress . ': ' . $e->getMessage());
        }

        return [
            'country' => null,
            'region' => null,
            'city' => null,
            'isp' => null,
            'location_string' => 'Unknown',
        ];
    }

    /**
     * Check if location is suspicious (impossible travel detection)
     */
    private function checkSuspiciousLocation($user, $locationData)
    {
        if (!$locationData['country']) {
            return false;
        }

        // Get user's last known location from IP history
        $lastIpHistory = IpHistory::where('user_id', $user->id)
            ->where('country', '!=', null)
            ->where('country', '!=', $locationData['country'])
            ->orderBy('last_seen_at', 'desc')
            ->first();

        if ($lastIpHistory && $lastIpHistory->country !== $locationData['country']) {
            // Check if the time difference suggests impossible travel
            $timeDiff = now()->diffInHours($lastIpHistory->last_seen_at);
            
            // If location changed and last seen was less than 2 hours ago, flag as suspicious
            // (This is a simple heuristic - you can make it more sophisticated)
            if ($timeDiff < 2) {
                return true;
            }
        }

        return false;
    }

    /**
     * Track IP history for user
     */
    private function trackIpHistory($user, Request $request)
    {
        $ipAddress = $request->ip();
        $locationData = $this->getLocationData($ipAddress);

        $ipHistory = IpHistory::where('user_id', $user->id)
            ->where('ip_address', $ipAddress)
            ->first();

        if ($ipHistory) {
            // Update existing IP history
            $ipHistory->update([
                'country' => $locationData['country'],
                'region' => $locationData['region'],
                'city' => $locationData['city'],
                'isp' => $locationData['isp'],
                'last_seen_at' => now(),
                'login_count' => $ipHistory->login_count + 1,
            ]);
        } else {
            // Create new IP history entry
            IpHistory::create([
                'user_id' => $user->id,
                'ip_address' => $ipAddress,
                'country' => $locationData['country'],
                'region' => $locationData['region'],
                'city' => $locationData['city'],
                'isp' => $locationData['isp'],
                'is_trusted' => false,
                'is_blocked' => false,
                'first_seen_at' => now(),
                'last_seen_at' => now(),
                'login_count' => 1,
                'failed_login_count' => 0,
            ]);
        }
    }

    /**
     * Track failed login attempt
     */
    private function trackFailedLogin($email, $ipAddress, $userAgent, $reason = 'Invalid credentials')
    {
        try {
            // Try to find user by email
            $user = User::where('email', $email)->first();
            
            if ($user) {
                // Track failed login in activity log
                UserActivity::create([
                    'user_id' => $user->id,
                    'token_id' => null,
                    'ip_address' => $ipAddress,
                    'user_agent' => $userAgent,
                    'action' => 'login_failed',
                    'route' => 'api/login',
                    'description' => $reason,
                    'last_activity' => now(),
                    'is_active' => 0,
                ]);

                // Update IP history failed login count
                $ipHistory = IpHistory::where('user_id', $user->id)
                    ->where('ip_address', $ipAddress)
                    ->first();

                if ($ipHistory) {
                    $ipHistory->increment('failed_login_count');
                    $ipHistory->update(['last_seen_at' => now()]);
                } else {
                    $locationData = $this->getLocationData($ipAddress);
                    IpHistory::create([
                        'user_id' => $user->id,
                        'ip_address' => $ipAddress,
                        'country' => $locationData['country'],
                        'region' => $locationData['region'],
                        'city' => $locationData['city'],
                        'isp' => $locationData['isp'],
                        'is_trusted' => false,
                        'is_blocked' => false,
                        'first_seen_at' => now(),
                        'last_seen_at' => now(),
                        'login_count' => 0,
                        'failed_login_count' => 1,
                    ]);
                }
            }
        } catch (\Exception $e) {
            \Log::error('Failed to track failed login: ' . $e->getMessage());
        }
    }

    //--------------- Track Device ----------------\\

    /**
     * Track user device using session ID and token ID
     * 
     * Logic:
     * - Same browser (same session) = 1 device (multiple tabs share session)
     * - Different browsers = different sessions = different devices
     * - Incognito mode = separate session = separate device
     */
    private function trackDevice($user, Request $request, $tokenId = null)
    {
        try {
            // Try to get session ID (may not be available in API routes)
            $sessionId = null;
            try {
                if (session()->isStarted()) {
                    $sessionId = session()->getId();
                }
            } catch (\Exception $e) {
                // Session not available in API routes, use token-based tracking
                $sessionId = null;
            }
            
            // If no session and no token, we can't track the device
            if (!$sessionId && !$tokenId) {
                \Log::warning('trackDevice: No session_id or token_id available for user ' . $user->id);
                return;
            }
            
            $userAgent = $request->userAgent();
            $ipAddress = $request->ip();
            $deviceInfo = $this->parseUserAgent($userAgent);
            $locationData = $this->getLocationData($ipAddress);

            // For API routes (Passport), use token_id as primary identifier
            // For web routes, use session_id as primary identifier
            // Different browsers = different tokens = different devices
            
            // Build unique key based on what's available
            if ($sessionId) {
                // Web route: use session_id
                $uniqueKey = [
                    'user_id' => $user->id,
                    'session_id' => $sessionId
                ];
            } elseif ($tokenId) {
                // API route: use token_id
                $uniqueKey = [
                    'user_id' => $user->id,
                    'token_id' => (string)$tokenId
                ];
            } else {
                // Can't track without session or token
                \Log::warning('trackDevice: No session_id or token_id for user ' . $user->id);
                return;
            }

            // Check if device exists first to preserve existing values
            $existingDevice = UserDevice::where($uniqueKey)->first();
            
            // Use updateOrCreate to ensure device is tracked correctly
            // This handles both creating new devices and updating existing ones
            $device = UserDevice::updateOrCreate(
                $uniqueKey,
                [
                    'session_id' => $sessionId,
                    'token_id' => $tokenId ? (string)$tokenId : null,
                    'browser' => $deviceInfo['browser'],
                    'browser_version' => $deviceInfo['browser_version'],
                    'platform' => $deviceInfo['platform'],
                    'device_type' => $deviceInfo['device_type'],
                    'ip_address' => $ipAddress,
                    'user_agent' => $userAgent,
                    'location' => $locationData['location_string'],
                    'last_activity' => now(),
                    'is_active' => 1,
                    'first_seen_at' => $existingDevice ? $existingDevice->first_seen_at : now(),
                    'is_trusted' => $existingDevice ? $existingDevice->is_trusted : false,
                    'is_blocked' => $existingDevice ? $existingDevice->is_blocked : false,
                ]
            );
            
            \Log::info('Device tracked: User ' . $user->id . ' | Browser: ' . $deviceInfo['browser'] . ' | Session: ' . ($sessionId ?? 'N/A') . ' | Token: ' . ($tokenId ?? 'N/A') . ' | Device ID: ' . $device->id);
        } catch (\Exception $e) {
            // Log error for debugging
            \Log::error('trackDevice error: ' . $e->getMessage() . ' | Trace: ' . $e->getTraceAsString());
        }
    }

    //--------------- Deactivate Device ----------------\\

    /**
     * Deactivate device on logout
     */
    private function deactivateDevice($user, Request $request, $tokenId = null)
    {
        try {
            // Try to get session ID (may not be available in API routes)
            $sessionId = null;
            try {
                $sessionId = session()->getId();
            } catch (\Exception $e) {
                // Session not available in API routes
                $sessionId = null;
            }

            if ($sessionId) {
                // Deactivate by session ID
                UserDevice::where('user_id', $user->id)
                    ->where('session_id', $sessionId)
                    ->update(['is_active' => 0, 'last_activity' => now()]);
            }

            if ($tokenId) {
                // Deactivate by token ID
                UserDevice::where('user_id', $user->id)
                    ->where('token_id', (string)$tokenId)
                    ->update(['is_active' => 0, 'last_activity' => now()]);
            }
        } catch (\Exception $e) {
            // Silently fail to not break logout process
            // Log error if needed: \Log::error('deactivateDevice error: ' . $e->getMessage());
        }
    }

}
