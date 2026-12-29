<?php

namespace App\Policies;

use App\Models\Commission;
use App\Models\User;
use App\Models\Permission;
use Illuminate\Auth\Access\HandlesAuthorization;

class CommissionPolicy
{
    use HandlesAuthorization;

    /**
     * Determine whether the user can view any models.
     * Owner/admin can view all, sales users can view their own
     *
     * @param  \App\Models\User  $user
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function viewAny(User $user)
    {
        // All authenticated users can view commissions (filtered by their role)
        return true;
    }

    /**
     * Determine whether the user can view the model.
     * Owner/admin can view all, sales users can only view their own
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\Commission  $commission
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function view(User $user, Commission $commission)
    {
        // Admin/owner can view all
        if ($this->isAdminOrOwner($user)) {
            return true;
        }
        
        // Sales users can only view their own commissions
        return $user->id === $commission->user_id;
    }

    /**
     * Determine whether the user can update payment.
     * Only owner/admin can mark commissions as paid
     *
     * @param  \App\Models\User  $user
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function updatePayment(User $user)
    {
        return $this->isAdminOrOwner($user);
    }

    /**
     * Check if user is admin or owner
     */
    private function isAdminOrOwner($user)
    {
        $role = $user->roles()->first();
        if (!$role) {
            return false;
        }

        // Check for admin or owner permissions
        $permissions = ['products_view', 'products_add', 'products_edit', 'products_delete'];
        foreach ($permissions as $permissionName) {
            $permission = Permission::where('name', $permissionName)->first();
            if ($permission && $user->hasRole($permission->roles)) {
                return true;
            }
        }

        return false;
    }

    /**
     * Determine whether the user can create models.
     *
     * @param  \App\Models\User  $user
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function create(User $user)
    {
        //
    }

    /**
     * Determine whether the user can update the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\Commission  $commission
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function update(User $user, Commission $commission)
    {
        //
    }

    /**
     * Determine whether the user can delete the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\Commission  $commission
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function delete(User $user, Commission $commission)
    {
        //
    }

    /**
     * Determine whether the user can restore the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\Commission  $commission
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function restore(User $user, Commission $commission)
    {
        //
    }

    /**
     * Determine whether the user can permanently delete the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\Commission  $commission
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function forceDelete(User $user, Commission $commission)
    {
        //
    }
}
