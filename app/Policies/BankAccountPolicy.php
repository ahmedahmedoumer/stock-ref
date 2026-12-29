<?php

namespace App\Policies;

use App\Models\BankAccount;
use App\Models\User;
use App\Models\Permission;
use Illuminate\Auth\Access\HandlesAuthorization;

class BankAccountPolicy
{
    use HandlesAuthorization;

    /**
     * Determine whether the user can view any models.
     *
     * @param  \App\Models\User  $user
     * @return mixed
     */
    public function viewAny(User $user)
    {
        //
    }

    /**
     * Determine whether the user can view the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\BankAccount  $bankAccount
     * @return mixed
     */
    public function view(User $user)
    {
        $permission = Permission::where('name', 'bank_account_view')->first();
        if ($permission && $permission->roles) {
            return $user->hasRole($permission->roles);
        }
        return false;
    }

    /**
     * Determine whether the user can create models.
     *
     * @param  \App\Models\User  $user
     * @return mixed
     */
    public function create(User $user)
    {
        $permission = Permission::where('name', 'bank_account_add')->first();
        if ($permission && $permission->roles) {
            return $user->hasRole($permission->roles);
        }
        return false;
    }

    /**
     * Determine whether the user can update the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\BankAccount  $bankAccount
     * @return mixed
     */
    public function update(User $user)
    {
        $permission = Permission::where('name', 'bank_account_edit')->first();
        if ($permission && $permission->roles) {
            return $user->hasRole($permission->roles);
        }
        return false;
    }

    /**
     * Determine whether the user can delete the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\BankAccount  $bankAccount
     * @return mixed
     */
    public function delete(User $user)
    {
        $permission = Permission::where('name', 'bank_account_delete')->first();
        if ($permission && $permission->roles) {
            return $user->hasRole($permission->roles);
        }
        return false;
    }

    public function check_record(User $user, $bankAccount)
    {
        return $user->id === $bankAccount->user_id;
    }

    /**
     * Determine whether the user can restore the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\BankAccount  $bankAccount
     * @return mixed
     */
    public function restore(User $user)
    {
        //
    }

    /**
     * Determine whether the user can permanently delete the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\BankAccount  $bankAccount
     * @return mixed
     */
    public function forceDelete(User $user)
    {
        //
    }
}

