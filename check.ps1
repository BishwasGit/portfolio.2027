$ErrorActionPreference='Stop'
foreach($task in 'typecheck','lint','build'){
 npm run $task
 if($LASTEXITCODE){exit 1}
}
