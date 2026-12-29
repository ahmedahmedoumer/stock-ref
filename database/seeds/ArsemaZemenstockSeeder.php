<?php

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

class ArsemaZemenstockSeeder extends Seeder
{
    /**
     * Load Arsema ZemenStock data from the extracted SQL dump.
     *
     * @return void
     */
    public function run()
    {
        $path = database_path('seeds/sql/arsema_zemenstock.sql');

        if (!is_file($path)) {
            throw new RuntimeException("Seed file not found: {$path}");
        }

        $statements = $this->statements(file_get_contents($path));
        $missing = [];

        foreach ($statements as $statement) {
            if (preg_match('/^(TRUNCATE TABLE|INSERT INTO) `([^`]+)`/i', $statement, $matches)) {
                $table = $matches[2];

                if (isset($missing[$table])) {
                    continue;
                }

                if (!Schema::hasTable($table)) {
                    $missing[$table] = true;
                    if ($this->command) {
                        $this->command->warn("Skipping missing table {$table}");
                    }
                    continue;
                }
            }

            DB::unprepared($statement);
        }
    }

    /**
     * Split the dump into statements. Each row in the file keeps balanced quotes.
     *
     * @param  string  $sql
     * @return array
     */
    protected function statements($sql)
    {
        $statements = [];
        $buffer = '';

        foreach (preg_split("/\r\n|\n|\r/", $sql) as $line) {
            if ($buffer === '' && ($line === '' || strpos(ltrim($line), '--') === 0)) {
                continue;
            }

            $buffer .= ($buffer === '' ? '' : "\n") . $line;

            if (substr(rtrim($line), -1) === ';') {
                $statements[] = $buffer;
                $buffer = '';
            }
        }

        if ($buffer !== '') {
            $statements[] = $buffer;
        }

        return $statements;
    }
}
