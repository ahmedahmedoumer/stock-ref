# Device Tracking Implementation Explanation

## Overview

This implementation tracks user devices using Laravel sessions and Passport tokens to accurately count active devices per user account.

## How Laravel Sessions Determine Device Count

### Session-Based Device Identification

Laravel sessions work as follows:

1. **Same Browser = Same Session**
   - When a user opens multiple tabs in the same browser (e.g., Chrome), all tabs share the same session cookie
   - `session()->getId()` returns the same session ID for all tabs
   - **Result: 1 device count**

2. **Different Browsers = Different Sessions**
   - Chrome and Brave on the same machine use different session cookies
   - Each browser gets its own unique session ID
   - **Result: 2 device counts**

3. **Incognito/Private Mode = Separate Session**
   - Incognito mode creates a completely separate cookie store
   - Normal Chrome and Incognito Chrome have different session IDs
   - **Result: 2 device counts**

## Implementation Details

### Database Schema (`user_devices` table)

```php
- user_id: Foreign key to users table
- session_id: Laravel session ID (for web routes)
- token_id: Passport token ID (for API routes)
- browser: Detected browser name (Chrome, Brave, Firefox, etc.)
- browser_version: Browser version
- platform: Operating system (Windows, Linux, macOS, etc.)
- device_type: Device category (desktop, mobile, tablet)
- ip_address: User's IP address
- user_agent: Full user agent string
- location: Geographic location (if available)
- last_activity: Timestamp of last activity
- is_active: Boolean flag (1 = active, 0 = inactive)
```

### Key Logic

#### 1. Login Device Tracking (`AuthController::trackDevice()`)

```php
// For web routes: Use session_id as unique identifier
// For API routes: Use token_id as unique identifier

$uniqueKey = $sessionId 
    ? ['user_id' => $user->id, 'session_id' => $sessionId]
    : ['user_id' => $user->id, 'token_id' => (string)$tokenId];

UserDevice::updateOrCreate($uniqueKey, [...]);
```

**Behavior:**
- Same session ID = Updates existing device record
- Different session ID = Creates new device record
- Multiple tabs in same browser = Same session ID = 1 device

#### 2. Activity Update Middleware (`UpdateDeviceActivity`)

Runs on every authenticated request to update `last_activity` timestamp:

```php
UserDevice::where('user_id', $user->id)
    ->where('is_active', 1)
    ->where('session_id', $sessionId) // or token_id
    ->update(['last_activity' => now()]);
```

#### 3. Logout Device Deactivation (`AuthController::deactivateDevice()`)

Sets `is_active = 0` when user logs out:

```php
UserDevice::where('user_id', $user->id)
    ->where('session_id', $sessionId)
    ->update(['is_active' => 0]);
```

## Scenario Explanations

### Scenario 1: Chrome (Linux) and Brave (Linux) - Same Time

**Question:** Should this count as 1 or 2 active devices?

**Answer:** **2 devices**

**Explanation:**
- Chrome and Brave are different browsers
- Each browser has its own session cookie
- Chrome session ID ≠ Brave session ID
- Two separate records in `user_devices` table
- **Count: 2 active devices**

### Scenario 2: Chrome with Two Tabs Open

**Question:** Should this count as 1 or 2 active devices?

**Answer:** **1 device**

**Explanation:**
- Both tabs share the same browser session
- Same session cookie = same session ID
- `session()->getId()` returns identical value for both tabs
- Only one record in `user_devices` table
- **Count: 1 active device**

### Scenario 3: Chrome Normal Mode and Chrome Incognito

**Question:** Should this count as 1 or 2 active devices?

**Answer:** **2 devices**

**Explanation:**
- Incognito mode uses a separate cookie store
- Normal Chrome session ID ≠ Incognito Chrome session ID
- Two different session IDs = two separate records
- **Count: 2 active devices**

## Browser Detection

The system detects browsers including:
- Chrome
- **Brave** (detected separately from Chrome via "Brave" in user agent)
- Firefox
- Safari
- Edge
- Opera
- Internet Explorer

Brave browser is detected by checking for "Brave" in the user agent string before checking for Chrome.

## API Routes (Passport Tokens)

For API routes using Passport authentication:
- `session_id` may be null
- `token_id` is used as the unique identifier
- Each token represents a separate device/session
- Same logic applies: same token = same device

## Usage in User Activity Page

The user activity page displays:
- Active device count per user (from `user_devices` table)
- Device information (browser, platform, device type)
- Last activity timestamp
- Ability to revoke individual device sessions

## Summary

| Scenario | Session IDs | Device Count |
|----------|-------------|--------------|
| Chrome + Brave (same time) | Different | 2 |
| Chrome 2 tabs | Same | 1 |
| Chrome normal + incognito | Different | 2 |
| Mobile + Desktop | Different | 2 |
| Same browser, different user | Different | 1 each |

The system accurately tracks devices based on session/token uniqueness, ensuring proper device counting for security and monitoring purposes.

