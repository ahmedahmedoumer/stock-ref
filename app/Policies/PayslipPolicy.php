<?php

namespace App\Policies;

use App\Models\Payslip;
use App\Models\User;
use App\Models\Permission;
use Illuminate\Auth\Access\HandlesAuthorization;

class PayslipPolicy
{
    use HandlesAuthorization;

    public function view(User $user)
    {
        $permission = Permission::where('name', 'bank_account_view')->first();
        if ($permission && $permission->roles) {
            return $user->hasRole($permission->roles);
        }
        return false;
    }

    public function create(User $user)
    {
        $permission = Permission::where('name', 'bank_account_edit')->first();
        if ($permission && $permission->roles) {
            return $user->hasRole($permission->roles);
        }
        return false;
    }

    public function update(User $user)
    {
        $permission = Permission::where('name', 'bank_account_edit')->first();
        if ($permission && $permission->roles) {
            return $user->hasRole($permission->roles);
        }
        return false;
    }

    public function delete(User $user)
    {
        $permission = Permission::where('name', 'bank_account_delete')->first();
        if ($permission && $permission->roles) {
            return $user->hasRole($permission->roles);
        }
        return false;
    }
}

