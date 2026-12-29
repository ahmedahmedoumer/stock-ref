<?php

namespace App\Http\Controllers;

use App\Models\Currency;
use App\Models\Setting;
use App\Models\PosSetting;
use App\Models\TelegramSetting;
use App\Models\TelegramUserNotification;
use App\Models\Client;
use App\Models\User;
use App\Models\Warehouse;
use App\Models\UserWarehouse;
use App\Models\sms_gateway;
use App\Models\UserActivity;
use App\Models\UserDevice;
use App\Models\IpHistory;
use File;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Http\Request;
use Intervention\Image\ImageManagerStatic as Image;
use \Nwidart\Modules\Facades\Module;
use Illuminate\Support\Facades\Config;

class SettingsController extends Controller
{


    //-------------- Update  Settings ---------------\\

    public function update(Request $request, $id)
    {
        $this->authorizeForUser($request->user('api'), 'update', Setting::class);

        $setting = Setting::findOrFail($id);
        $currentAvatar = $setting->logo;
        if ($request->logo != $currentAvatar) {

            $image = $request->file('logo');
            $path = public_path() . '/images';
            $filename = rand(11111111, 99999999) . $image->getClientOriginalName();

            $image_resize = Image::make($image->getRealPath());
            $image_resize->resize(80, 80);
            $image_resize->save(public_path('/images/' . $filename));

            $userPhoto = $path . '/' . $currentAvatar;
            if (file_exists($userPhoto)) {
                if ($setting->logo != 'logo-default.png') {
                    @unlink($userPhoto);
                }
            }
        } else {
            $filename = $currentAvatar;
        }
        if ($request['currency'] != 'null') {
            $currency = $request['currency'];
        } else {
            $currency = null;
        }

        if ($request['client'] != 'null') {
            $client = $request['client'];
        } else {
            $client = null;
        }

        if ($request['warehouse'] != 'null') {
            $warehouse = $request['warehouse'];
        } else {
            $warehouse = null;
        }

        if ($request['sms_gateway'] != 'null') {
            $sms_gateway = $request['sms_gateway'];
        } else {
            $sms_gateway = null;
        }

        if ($request['default_language'] != 'null') {
            $default_language = $request['default_language'];
        } else {
            $default_language = 'en';
        }
        Setting::whereId($id)->update([
            'currency_id' => $currency,
            'client_id' => $client,
            'warehouse_id' => $warehouse,
            'email' => $request['email'],
            'default_language' =>  $default_language,
            'CompanyName' => $request['CompanyName'],
            'CompanyPhone' => $request['CompanyPhone'],
            'CompanyAdress' => $request['CompanyAdress'],
            'footer' => $request['footer'],
            'developed_by' => $request['developed_by'],
            'is_invoice_footer' => $request['is_invoice_footer']== 'true' ? 1 : 0,
            'invoice_footer' => $request['invoice_footer'],
            'sms_gateway' => $sms_gateway,
            'logo' => $filename,
            'is_commission_allowed' => $request['is_commission_allowed']== 'true' ? 1 : 0,
        ]);

        $this->setEnvironmentValue([
            'APP_TIMEZONE' => $request['timezone'] !== null?'"' . $request['timezone'] . '"':'"UTC"',
        ]);

        Artisan::call('config:cache');
        Artisan::call('config:clear');

        return response()->json(['success' => true]);
    }


     //-------------- Get Pos Settings ---------------\\

     public function get_pos_Settings(Request $request)
     {
         $this->authorizeForUser($request->user('api'), 'pos_settings', Setting::class);
 
         $PosSetting = PosSetting::where('deleted_at', '=', null)->first();

         return response()->json([
             'pos_settings' => $PosSetting
            ], 200);
    
    }


     //-------------- Update Pos settings ---------------\\

     public function update_pos_settings(Request $request, $id)
     {
        $this->authorizeForUser($request->user('api'), 'pos_settings', Setting::class);
 
        request()->validate([
            'note_customer' => 'required',
        ]);

        PosSetting::whereId($id)->update([
             'note_customer'  => $request['note_customer'],
             'show_note'      => $request['show_note'],
             'show_barcode'   => $request['show_barcode'],
             'show_discount'  => $request['show_discount'],
             'show_customer'  => $request['show_customer'],
             'show_email'     => $request['show_email'],
             'show_phone'     => $request['show_phone'],
             'show_address'   => $request['show_address'],
             'is_printable'   => $request['is_printable']== 'true' ? 1 : 0,
         ]);
 
         return response()->json(['success' => true]);
 
     }

    //-------------- Get Telegram Settings ---------------\\

    public function get_telegram_Settings(Request $request)
    {
        $this->authorizeForUser($request->user('api'), 'setting_system', Setting::class);

        $TelegramSetting = TelegramSetting::where('deleted_at', '=', null)->first();

        if ($TelegramSetting && $TelegramSetting->notification_types) {
            $TelegramSetting->notification_types = json_decode($TelegramSetting->notification_types, true);
        }

        return response()->json([
            'telegram_settings' => $TelegramSetting
        ], 200);
    }

    //-------------- Update Telegram Settings ---------------\\

    public function update_telegram_settings(Request $request, $id = null)
    {
        $this->authorizeForUser($request->user('api'), 'setting_system', Setting::class);

        request()->validate([
            'bot_token' => 'required',
            'chat_id' => 'nullable',
        ]);

        $telegramSetting = TelegramSetting::where('deleted_at', '=', null)->first();
        
        if (!$telegramSetting) {
            $telegramSetting = new TelegramSetting();
            $telegramSetting->id = 1;
        }

        $telegramSetting->bot_token = $request['bot_token'];
        // chat_id is optional for saving; only update it when provided and non-empty
        if ($request->filled('chat_id')) {
            $telegramSetting->chat_id = $request['chat_id'];
        }
        $telegramSetting->is_enabled = $request['is_enabled'] == 'true' || $request['is_enabled'] === true ? 1 : 0;
        $telegramSetting->notification_types = json_encode($request['notification_types'] ?? []);
        $telegramSetting->save();

        return response()->json(['success' => true]);
    }

    //-------------- Store Telegram Settings ---------------\\

    public function store_telegram_settings(Request $request)
    {
        $this->authorizeForUser($request->user('api'), 'setting_system', Setting::class);

        request()->validate([
            'bot_token' => 'required',
            'chat_id' => 'nullable',
        ]);

        $telegramSetting = new TelegramSetting();
        $telegramSetting->bot_token = $request['bot_token'];
        $telegramSetting->chat_id = $request->filled('chat_id') ? $request['chat_id'] : null;
        $telegramSetting->is_enabled = $request['is_enabled'] == 'true' || $request['is_enabled'] === true ? 1 : 0;
        $telegramSetting->notification_types = json_encode($request['notification_types'] ?? []);
        $telegramSetting->save();

        return response()->json(['success' => true, 'telegram_settings' => $telegramSetting]);
    }

    //-------------- Test Telegram Notification ---------------\\

    public function test_telegram_notification(Request $request)
    {
        $this->authorizeForUser($request->user('api'), 'setting_system', Setting::class);

        request()->validate([
            'bot_token' => 'required',
            'chat_id' => 'required',
        ]);

        try {
            $botToken = $request['bot_token'];
            $chatId = $request['chat_id'];
            $message = "Test notification from " . config('app.name') . " system. If you receive this message, your Telegram settings are configured correctly!";

            $url = "https://api.telegram.org/bot{$botToken}/sendMessage";
            $data = [
                'chat_id' => $chatId,
                'text' => $message,
                'parse_mode' => 'HTML'
            ];

            $ch = curl_init();
            curl_setopt($ch, CURLOPT_URL, $url);
            curl_setopt($ch, CURLOPT_POST, 1);
            curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($data));
            curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
            $response = curl_exec($ch);
            $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
            curl_close($ch);

            if ($httpCode == 200) {
                $result = json_decode($response, true);
                if ($result && $result['ok']) {
                    return response()->json(['success' => true, 'message' => 'Test notification sent successfully']);
                } else {
                    return response()->json(['success' => false, 'message' => 'Failed to send notification: ' . ($result['description'] ?? 'Unknown error')], 400);
                }
            } else {
                return response()->json(['success' => false, 'message' => 'Failed to connect to Telegram API'], 400);
            }
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => 'Error: ' . $e->getMessage()], 500);
        }
    }

    //-------------- Get Telegram User Notifications ---------------\\

    public function get_telegram_user_notifications(Request $request)
    {
        $this->authorizeForUser($request->user('api'), 'setting_system', Setting::class);

        $userNotifications = TelegramUserNotification::with('user')
            ->where('deleted_at', null)
            ->get();

        foreach ($userNotifications as $notification) {
            if ($notification->notification_types) {
                $notification->notification_types = json_decode($notification->notification_types, true);
            } else {
                $notification->notification_types = [];
            }
        }

        return response()->json([
            'user_notifications' => $userNotifications
        ], 200);
    }

    //-------------- Store Telegram User Notification ---------------\\

    public function store_telegram_user_notification(Request $request)
    {
        $this->authorizeForUser($request->user('api'), 'setting_system', Setting::class);

        request()->validate([
            'user_id' => 'required|exists:users,id',
            'name' => 'required|string|max:191',
            'chat_id' => 'required|string|max:191',
        ]);

        $userNotification = TelegramUserNotification::create([
            'user_id' => $request['user_id'],
            'name' => $request['name'],
            'chat_id' => $request['chat_id'],
            'notification_types' => json_encode($request['notification_types'] ?? []),
            'is_enabled' => $request['is_enabled'] == 'true' || $request['is_enabled'] === true ? 1 : 0,
        ]);

        return response()->json(['success' => true, 'user_notification' => $userNotification]);
    }

    //-------------- Update Telegram User Notification ---------------\\

    public function update_telegram_user_notification(Request $request, $id)
    {
        $this->authorizeForUser($request->user('api'), 'setting_system', Setting::class);

        request()->validate([
            'name' => 'required|string|max:191',
            'chat_id' => 'required|string|max:191',
        ]);

        $userNotification = TelegramUserNotification::findOrFail($id);
        $userNotification->name = $request['name'];
        $userNotification->chat_id = $request['chat_id'];
        $userNotification->notification_types = json_encode($request['notification_types'] ?? []);
        $userNotification->is_enabled = $request['is_enabled'] == 'true' || $request['is_enabled'] === true ? 1 : 0;
        $userNotification->save();

        return response()->json(['success' => true]);
    }

    //-------------- Delete Telegram User Notification ---------------\\

    public function delete_telegram_user_notification(Request $request, $id)
    {
        $this->authorizeForUser($request->user('api'), 'setting_system', Setting::class);

        $userNotification = TelegramUserNotification::findOrFail($id);
        $userNotification->delete();

        return response()->json(['success' => true]);
    }

    //-------------- Get All Users for Selection ---------------\\

    public function get_users_for_telegram(Request $request)
    {
        $this->authorizeForUser($request->user('api'), 'setting_system', Setting::class);

        $users = User::where('deleted_at', null)
            ->select('id', 'username', 'email', 'firstname', 'lastname')
            ->get();

        return response()->json(['users' => $users], 200);
     }
    

    //-------------- Get All Settings ---------------\\

    public function getSettings(Request $request)
    {
        $this->authorizeForUser($request->user('api'), 'view', Setting::class);

        $settings = Setting::where('deleted_at', '=', null)->first();
        if ($settings) {
            if ($settings->currency_id) {
                if (Currency::where('id', $settings->currency_id)->where('deleted_at', '=', null)->first()) {
                    $item['currency_id'] = $settings->currency_id;
                } else {
                    $item['currency_id'] = '';
                }
            } else {
                $item['currency_id'] = '';
            }

            if ($settings->client_id) {
                if (Client::where('id', $settings->client_id)->where('deleted_at', '=', null)->first()) {
                    $item['client_id'] = $settings->client_id;
                } else {
                    $item['client_id'] = '';
                }
            } else {
                $item['client_id'] = '';
            }

            if ($settings->warehouse_id) {
                if (Warehouse::where('id', $settings->warehouse_id)->where('deleted_at', '=', null)->first()) {
                    $item['warehouse_id'] = $settings->warehouse_id;
                } else {
                    $item['warehouse_id'] = '';
                }
            } else {
                $item['warehouse_id'] = '';
            }

            if ($settings->sms_gateway) {
                if (sms_gateway::where('id', $settings->sms_gateway)->where('deleted_at', '=', null)->first()) {
                    $item['sms_gateway'] = $settings->sms_gateway;
                } else {
                    $item['sms_gateway'] = '';
                }
            } else {
                $item['sms_gateway'] = '';
            }

            $item['id'] = $settings->id;
            $item['email'] = $settings->email;
            $item['CompanyName'] = $settings->CompanyName;
            $item['CompanyPhone'] = $settings->CompanyPhone;
            $item['CompanyAdress'] = $settings->CompanyAdress;
            $item['logo'] = $settings->logo;
            $item['footer'] = $settings->footer;
            $item['developed_by'] = $settings->developed_by;
            $item['default_language'] = $settings->default_language;
            $item['is_invoice_footer'] = $settings->is_invoice_footer;
            $item['invoice_footer'] = $settings->invoice_footer;
            $item['is_bank_allowed'] = $settings->is_bank_allowed ?? 0;
            $item['is_package_allowed'] = $settings->is_package_allowed ?? 0;
            $item['is_session_allowed'] = $settings->is_session_allowed ?? 0;
            $item['is_commission_allowed'] = $settings->is_commission_allowed ?? 0;
            $item['timezone'] = env('APP_TIMEZONE') == null?'UTC':env('APP_TIMEZONE');

            $zones_array = array();
            $timestamp = time();
            foreach(timezone_identifiers_list() as $key => $zone){
                date_default_timezone_set($zone);
                $zones_array[$key]['zone'] = $zone;
                $zones_array[$key]['diff_from_GMT'] = 'UTC/GMT ' . date('P', $timestamp);
                $zones_array[$key]['label'] = $zones_array[$key]['diff_from_GMT'] . ' - ' . $zones_array[$key]['zone'];
            }

            $Currencies = Currency::where('deleted_at', null)->get(['id', 'name']);
            $clients = client::where('deleted_at', '=', null)->get(['id', 'name']);
            $sms_gateway = sms_gateway::where('deleted_at', '=', null)->get(['id', 'title']);

            //get warehouses assigned to user
            $user_auth = auth()->user();
            if($user_auth->is_all_warehouses){
                $warehouses = Warehouse::where('deleted_at', '=', null)->get(['id', 'name']);
            }else{
                $warehouses_id = UserWarehouse::where('user_id', $user_auth->id)->pluck('warehouse_id')->toArray();
                $warehouses = Warehouse::where('deleted_at', '=', null)->whereIn('id', $warehouses_id)->get(['id', 'name']);
            }

            return response()->json([
                'settings' => $item ,
                'currencies' => $Currencies,
                'clients' => $clients , 
                'warehouses' => $warehouses,
                'sms_gateway' => $sms_gateway,
                'zones_array' => $zones_array,
            ], 200);
        } else {
            return response()->json(['statut' => 'error'], 500);
        }
    }


    //-------------- Clear_Cache ---------------\\

    public function Clear_Cache(Request $request)
    {
        Artisan::call('cache:clear');
        Artisan::call('view:clear');
        Artisan::call('route:clear');
    }

   
    //-------------- Set Environment Value ---------------\\

    public function setEnvironmentValue(array $values)
    {
        $envFile = app()->environmentFilePath();
        $str = file_get_contents($envFile);
        $str .= "\r\n";
        if (count($values) > 0) {
            foreach ($values as $envKey => $envValue) {
    
                $keyPosition = strpos($str, "$envKey=");
                $endOfLinePosition = strpos($str, "\n", $keyPosition);
                $oldLine = substr($str, $keyPosition, $endOfLinePosition - $keyPosition);
    
                if (is_bool($keyPosition) && $keyPosition === false) {
                    // variable doesnot exist
                    $str .= "$envKey=$envValue";
                    $str .= "\r\n";
                } else {
                    // variable exist                    
                    $str = str_replace($oldLine, "$envKey=$envValue", $str);
                }            
            }
        }
    
        $str = substr($str, 0, -1);
        if (!file_put_contents($envFile, $str)) {
            return false;
        }
    
        app()->loadEnvironmentFrom($envFile);    
    
        return true;
    }

    //-------------- Get User Activities ---------------\\

    public function get_user_activities(Request $request)
    {
        $this->authorizeForUser($request->user('api'), 'setting_system', Setting::class);

        $perPage = $request->limit ?? 10;
        $pageStart = \Request::get('page', 1);
        $offSet = ($pageStart * $perPage) - $perPage;
        $order = $request->SortField ?? 'last_activity';
        $dir = $request->SortType ?? 'desc';

        $activities = UserActivity::with('user:id,username,email,firstname,lastname,avatar')
            ->where('deleted_at', null)
            ->where('is_active', 1); // Only show active sessions

        // Filter by user if provided
        if ($request->user_id) {
            $activities->where('user_id', $request->user_id);
        }

        // Filter by action if provided
        if ($request->action) {
            $activities->where('action', $request->action);
        }

        // Filter by device type if provided
        if ($request->device_type) {
            $activities->where('device_type', $request->device_type);
        }

        $total = $activities->count();
        $activities = $activities->orderBy($order, $dir)
            ->offset($offSet)
            ->limit($perPage)
            ->get();

        // Get active device counts per user from user_devices table
        $userDeviceCounts = UserDevice::where('deleted_at', null)
            ->where('is_active', 1)
            ->selectRaw('user_id, COUNT(*) as active_devices')
            ->groupBy('user_id')
            ->pluck('active_devices', 'user_id')
            ->toArray();

        // Add active device count to each activity
        $activities->each(function ($activity) use ($userDeviceCounts) {
            $activity->user_active_devices = $userDeviceCounts[$activity->user_id] ?? 0;
        });

        return response()->json([
            'activities' => $activities,
            'totalRows' => $total,
        ], 200);
    }

    //-------------- Get Current User Activities ---------------\\

    public function get_current_user_activities(Request $request)
    {
        $user = $request->user('api');
        
        $activities = UserActivity::where('user_id', $user->id)
            ->where('deleted_at', null)
            ->where('is_active', 1)
            ->orderBy('last_activity', 'desc')
            ->get();

        // Get active sessions count
        $activeSessions = UserActivity::where('user_id', $user->id)
            ->where('deleted_at', null)
            ->where('is_active', 1)
            ->count();

        // Get device breakdown
        $devices = UserActivity::where('user_id', $user->id)
            ->where('deleted_at', null)
            ->where('is_active', 1)
            ->selectRaw('device_type, platform, browser, COUNT(*) as count')
            ->groupBy('device_type', 'platform', 'browser')
            ->get();

        return response()->json([
            'activities' => $activities,
            'active_sessions' => $activeSessions,
            'devices' => $devices,
        ], 200);
    }

    //-------------- Revoke User Activity (Logout Device) ---------------\\

    public function revoke_user_activity(Request $request, $id)
    {
        $this->authorizeForUser($request->user('api'), 'setting_system', Setting::class);

        $activity = UserActivity::findOrFail($id);
        
        // Revoke the token if it exists
        if ($activity->token_id) {
            $token = \Laravel\Passport\Token::find($activity->token_id);
            if ($token && !$token->revoked) {
                // Revoke the token - this will invalidate it immediately
                $token->revoke();
                
                // Also revoke associated refresh tokens
                $refreshTokens = \Laravel\Passport\RefreshToken::where('access_token_id', $token->id)->get();
                foreach ($refreshTokens as $refreshToken) {
                    $refreshToken->revoke();
                }
            }
        }

        // Mark activity as inactive
        $activity->is_active = 0;
        $activity->action = 'logout';
        $activity->last_activity = now();
        $activity->save();

        // Also deactivate the device if it exists
        if ($activity->token_id) {
            UserDevice::where('user_id', $activity->user_id)
                ->where('token_id', (string)$activity->token_id)
                ->update(['is_active' => 0, 'last_activity' => now()]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Session revoked successfully. User will be logged out on their next request.'
        ], 200);
    }

    //-------------- Revoke All User Activities (Logout All Devices) ---------------\\

    public function revoke_all_user_activities(Request $request, $userId)
    {
        $this->authorizeForUser($request->user('api'), 'setting_system', Setting::class);

        $activities = UserActivity::where('user_id', $userId)
            ->where('is_active', 1)
            ->where('deleted_at', null)
            ->get();

        $revokedCount = 0;
        foreach ($activities as $activity) {
            if ($activity->token_id) {
                $token = \Laravel\Passport\Token::find($activity->token_id);
                if ($token && !$token->revoked) {
                    // Revoke the token
                    $token->revoke();
                    
                    // Also revoke associated refresh tokens
                    $refreshTokens = \Laravel\Passport\RefreshToken::where('access_token_id', $token->id)->get();
                    foreach ($refreshTokens as $refreshToken) {
                        $refreshToken->revoke();
                    }
                    
                    $revokedCount++;
                }
            }
            $activity->is_active = 0;
            $activity->action = 'logout';
            $activity->last_activity = now();
            $activity->save();

            // Also deactivate the device
            if ($activity->token_id) {
                UserDevice::where('user_id', $activity->user_id)
                    ->where('token_id', (string)$activity->token_id)
                    ->update(['is_active' => 0, 'last_activity' => now()]);
            }
        }

        return response()->json([
            'success' => true,
            'message' => "All sessions revoked successfully. {$revokedCount} token(s) invalidated. Users will be logged out on their next request."
        ], 200);
    }

    //-------------- Get User Activity Statistics ---------------\\

    public function get_user_activity_stats(Request $request)
    {
        $this->authorizeForUser($request->user('api'), 'setting_system', Setting::class);

        $userId = $request->user_id ?? null;

        $query = UserActivity::where('deleted_at', null);
        
        if ($userId) {
            $query->where('user_id', $userId);
        }

        $baseQuery = clone $query;
        $activeQuery = (clone $query)->where('is_active', 1);
        
        // Get device stats from user_devices table
        $deviceQuery = UserDevice::where('deleted_at', null)
            ->where('is_active', 1);
        
        if ($userId) {
            $deviceQuery->where('user_id', $userId);
        }

        $stats = [
            'total_logins' => $baseQuery->where('action', 'login')->count(),
            'active_sessions' => $activeQuery->count(),
            'total_devices' => $deviceQuery->count(),
            'device_breakdown' => $deviceQuery
                ->selectRaw('device_type, COUNT(*) as count')
                ->groupBy('device_type')
                ->get(),
            'platform_breakdown' => $deviceQuery
                ->selectRaw('platform, COUNT(*) as count')
                ->groupBy('platform')
                ->get(),
            'recent_activities' => (clone $query)->orderBy('last_activity', 'desc')
                ->limit(10)
                ->with('user:id,username,email,firstname,lastname')
                ->get(),
        ];

        return response()->json(['stats' => $stats], 200);
    }

    //-------------- Get Account Activity History ---------------\\

    public function get_account_activity_history(Request $request, $userId)
    {
        $this->authorizeForUser($request->user('api'), 'setting_system', Setting::class);

        $perPage = $request->limit ?? 50;
        $pageStart = \Request::get('page', 1);
        $offSet = ($pageStart * $perPage) - $perPage;
        $order = $request->SortField ?? 'last_activity';
        $dir = $request->SortType ?? 'desc';

        $activities = UserActivity::where('user_id', $userId)
            ->where('deleted_at', null)
            ->orderBy($order, $dir)
            ->offset($offSet)
            ->limit($perPage)
            ->get();

        $total = UserActivity::where('user_id', $userId)
            ->where('deleted_at', null)
            ->count();

        return response()->json([
            'activities' => $activities,
            'totalRows' => $total,
        ], 200);
    }

    //-------------- Get Device History ---------------\\

    public function get_device_history(Request $request, $userId = null)
    {
        $user = $request->user('api');
        $targetUserId = $userId ?? $user->id;

        // Users can only view their own devices unless they're admins
        if ($targetUserId != $user->id) {
            $this->authorizeForUser($user, 'setting_system', Setting::class);
        }

        $devices = UserDevice::where('user_id', $targetUserId)
            ->where('deleted_at', null)
            ->orderBy('last_activity', 'desc')
            ->get();

        return response()->json(['devices' => $devices], 200);
    }

    //-------------- Get Active Sessions ---------------\\

    public function get_active_sessions(Request $request, $userId = null)
    {
        $user = $request->user('api');
        $targetUserId = $userId ?? $user->id;

        // Users can only view their own sessions unless they're admins
        if ($targetUserId != $user->id) {
            $this->authorizeForUser($user, 'setting_system', Setting::class);
        }

        $sessions = UserActivity::where('user_id', $targetUserId)
            ->where('deleted_at', null)
            ->where('is_active', 1)
            ->orderBy('last_activity', 'desc')
            ->get();

        return response()->json(['sessions' => $sessions], 200);
    }

    //-------------- Mark Device as Trusted ---------------\\

    public function mark_device_trusted(Request $request, $deviceId)
    {
        $user = $request->user('api');
        $device = UserDevice::findOrFail($deviceId);

        // Users can only trust their own devices unless they're admins
        if ($device->user_id != $user->id) {
            $this->authorizeForUser($user, 'setting_system', Setting::class);
        }

        $device->is_trusted = $request->is_trusted ?? true;
        $device->is_blocked = false; // Can't be both trusted and blocked
        $device->save();

        return response()->json([
            'success' => true,
            'message' => 'Device trust status updated',
            'device' => $device,
        ], 200);
    }

    //-------------- Block Device ---------------\\

    public function block_device(Request $request, $deviceId)
    {
        $user = $request->user('api');
        $device = UserDevice::findOrFail($deviceId);

        // Only admins can block devices
        $this->authorizeForUser($user, 'setting_system', Setting::class);

        $device->is_blocked = $request->is_blocked ?? true;
        $device->is_trusted = false; // Can't be both trusted and blocked
        $device->is_active = 0; // Deactivate when blocked
        $device->save();

        // Revoke associated token if exists
        if ($device->token_id) {
            $token = \Laravel\Passport\Token::find($device->token_id);
            if ($token && !$token->revoked) {
                $token->revoke();
            }
        }

        return response()->json([
            'success' => true,
            'message' => 'Device blocked successfully',
            'device' => $device,
        ], 200);
    }

    //-------------- Get IP History ---------------\\

    public function get_ip_history(Request $request, $userId = null)
    {
        $user = $request->user('api');
        $targetUserId = $userId ?? $user->id;

        // Users can only view their own IP history unless they're admins
        if ($targetUserId != $user->id) {
            $this->authorizeForUser($user, 'setting_system', Setting::class);
        }

        $ipHistory = IpHistory::where('user_id', $targetUserId)
            ->where('deleted_at', null)
            ->orderBy('last_seen_at', 'desc')
            ->get();

        return response()->json(['ip_history' => $ipHistory], 200);
    }

    //-------------- Mark IP as Trusted/Blocked ---------------\\

    public function update_ip_status(Request $request, $ipHistoryId)
    {
        $this->authorizeForUser($request->user('api'), 'setting_system', Setting::class);

        $ipHistory = IpHistory::findOrFail($ipHistoryId);

        if ($request->has('is_trusted')) {
            $ipHistory->is_trusted = $request->is_trusted;
            if ($request->is_trusted) {
                $ipHistory->is_blocked = false; // Can't be both
            }
        }

        if ($request->has('is_blocked')) {
            $ipHistory->is_blocked = $request->is_blocked;
            if ($request->is_blocked) {
                $ipHistory->is_trusted = false; // Can't be both
            }
        }

        $ipHistory->save();

        return response()->json([
            'success' => true,
            'message' => 'IP status updated',
            'ip_history' => $ipHistory,
        ], 200);
    }

    //-------------- Revoke All Sessions Except Current ---------------\\

    public function revoke_all_sessions_except_current(Request $request)
    {
        $user = $request->user('api');
        $currentToken = $user->token();

        if (!$currentToken || $currentToken instanceof \Laravel\Passport\TransientToken) {
            return response()->json([
                'success' => false,
                'message' => 'Current session token not found',
            ], 400);
        }

        $currentTokenId = $currentToken->id;
        $revokedCount = 0;

        // Revoke all other tokens
        $tokens = \Laravel\Passport\Token::where('user_id', $user->id)
            ->where('id', '!=', $currentTokenId)
            ->where('revoked', false)
            ->get();

        foreach ($tokens as $token) {
            $token->revoke();
            $revokedCount++;

            // Deactivate associated devices
            UserDevice::where('user_id', $user->id)
                ->where('token_id', (string)$token->id)
                ->update(['is_active' => 0, 'last_activity' => now()]);

            // Mark activities as inactive
            UserActivity::where('user_id', $user->id)
                ->where('token_id', (string)$token->id)
                ->update(['is_active' => 0, 'action' => 'logout', 'last_activity' => now()]);
        }

        return response()->json([
            'success' => true,
            'message' => "All other sessions revoked successfully. {$revokedCount} session(s) invalidated.",
        ], 200);
    }

}
