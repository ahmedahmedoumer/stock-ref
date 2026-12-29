<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

class AddReportsPaymentHistoryPermission extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        // Fresh installations seed permissions later with fixed IDs.
        // If table is empty here, skip to avoid primary-key collisions in seeders.
        if (DB::table('permissions')->count() === 0) {
            return;
        }

        $permission = DB::table('permissions')
            ->where('name', 'Reports_payment_history')
            ->first();

        if (!$permission) {
            $permissionId = DB::table('permissions')->insertGetId([
                'name' => 'Reports_payment_history',
            ]);
        } else {
            $permissionId = $permission->id;
        }

        // On a fresh migrate, roles are usually created later by seeders.
        // Attach only when owner role exists to avoid FK errors.
        $ownerRoleExists = DB::table('roles')->where('id', 1)->exists();
        if ($ownerRoleExists) {
            $exists = DB::table('permission_role')
                ->where('permission_id', $permissionId)
                ->where('role_id', 1)
                ->exists();

            if (!$exists) {
                DB::table('permission_role')->insert([
                    'permission_id' => $permissionId,
                    'role_id' => 1,
                ]);
            }
        }
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        $permission = DB::table('permissions')
            ->where('name', 'Reports_payment_history')
            ->first();

        if ($permission) {
            DB::table('permission_role')
                ->where('permission_id', $permission->id)
                ->delete();

            DB::table('permissions')
                ->where('id', $permission->id)
                ->delete();
        }
    }
}
