<#
.SYNOPSIS
    Diagnostico Rapido de Bancada - Delaware Informatica (Joao Pessoa - PB)
.DESCRIPTION
    Coleta informacoes reais de hardware (placa-mae, CPU, RAM, discos SSD/HD,
    temperatura ACPI e bateria), exibe na tela e salva um laudo em TXT.
#>

[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

$dataHora = Get-Date -Format "dd/MM/yyyy HH:mm:ss"
$stampArquivo = Get-Date -Format "yyyyMMdd-HHmmss"
$nomeMaquina = $env:COMPUTERNAME

# Tenta salvar na Area de Trabalho do usuario; se falhar, salva na pasta atual
$desktop = [Environment]::GetFolderPath("Desktop")
if (-not (Test-Path $desktop)) { $desktop = $PSScriptRoot }
$caminhoLaudo = Join-Path $desktop "Laudo-Delaware-$nomeMaquina-$stampArquivo.txt"

$linhas = New-Object System.Collections.Generic.List[string]
function Add-Line([string]$texto) {
    $linhas.Add($texto)
    Write-Host $texto
}

Add-Line "===================================================================="
Add-Line "  DELAWARE INFORMATICA - LAUDO TECNICO DE DIAGNOSTICO RAPIDO"
Add-Line "  Miramar / Domicilio - Joao Pessoa - PB | WhatsApp: (83) 98786-5353"
Add-Line "===================================================================="
Add-Line "Data/Hora : $dataHora"
Add-Line "Computador: $nomeMaquina"
Add-Line ""

# 1. Sistema Operacional
try {
    $os = Get-CimInstance Win32_OperatingSystem
    $uptime = (Get-Date) - $os.LastBootUpTime
    Add-Line "[SISTEMA OPERACIONAL]"
    Add-Line "  SO       : $($os.Caption) (Build $($os.BuildNumber))"
    Add-Line "  Uptime   : $([int]$uptime.TotalHours)h $($uptime.Minutes)m"
    Add-Line ""
} catch {
    Add-Line "[SISTEMA OPERACIONAL] Nao foi possivel consultar."
}

# 2. Placa-mae e BIOS
try {
    $board = Get-CimInstance Win32_BaseBoard
    $bios = Get-CimInstance Win32_BIOS
    Add-Line "[PLACA-MAE & BIOS]"
    Add-Line "  Fabricante: $($board.Manufacturer)"
    Add-Line "  Modelo    : $($board.Product)"
    Add-Line "  BIOS      : $($bios.SMBIOSBIOSVersion)"
    Add-Line ""
} catch {
    Add-Line "[PLACA-MAE & BIOS] Nao foi possivel consultar."
}

# 3. Processador
try {
    $cpus = Get-CimInstance Win32_Processor
    Add-Line "[PROCESSADOR]"
    foreach ($cpu in $cpus) {
        Add-Line "  Modelo    : $($cpu.Name.Trim())"
        Add-Line "  Nucleos   : $($cpu.NumberOfCores) fisicos / $($cpu.NumberOfLogicalProcessors) threads @ $($cpu.MaxClockSpeed) MHz"
    }
    Add-Line ""
} catch {
    Add-Line "[PROCESSADOR] Nao foi possivel consultar."
}

# 4. Memoria RAM
try {
    $mems = Get-CimInstance Win32_PhysicalMemory
    $totalRamGB = [math]::Round(($mems | Measure-Object -Property Capacity -Sum).Sum / 1GB, 2)
    Add-Line "[MEMORIA RAM]"
    Add-Line "  Total Instalado: $totalRamGB GB"
    $slotIdx = 1
    foreach ($m in $mems) {
        $capGB = [math]::Round($m.Capacity / 1GB, 2)
        Add-Line "  Modulo $slotIdx       : $capGB GB | $($m.Speed) MHz | $($m.Manufacturer) ($($m.PartNumber.Trim()))"
        $slotIdx++
    }
    Add-Line ""
} catch {
    Add-Line "[MEMORIA RAM] Nao foi possivel consultar."
}

# 5. Discos Fisicos (Saude) e Volumes (Espaco)
Add-Line "[ARMAZENAMENTO - DISCOS FISICOS]"
try {
    $discos = Get-PhysicalDisk
    foreach ($d in $discos) {
        $tamGB = [math]::Round($d.Size / 1GB, 1)
        Add-Line "  - $($d.FriendlyName) | Tipo: $($d.MediaType) | $tamGB GB | Saude: $($d.HealthStatus) | Status: $($d.OperationalStatus)"
    }
} catch {
    Add-Line "  Nao foi possivel consultar Get-PhysicalDisk."
}

Add-Line ""
Add-Line "[PARTICOES / ESPACO LIVRE]"
try {
    $vols = Get-CimInstance Win32_LogicalDisk -Filter "DriveType=3"
    foreach ($v in $vols) {
        $total = [math]::Round($v.Size / 1GB, 1)
        $livre = [math]::Round($v.FreeSpace / 1GB, 1)
        $pctLivre = if ($total -gt 0) { [math]::Round(($livre / $total) * 100, 1) } else { 0 }
        Add-Line "  Unidade $($v.DeviceID) ($($v.VolumeName)) -> Livre: $livre GB de $total GB ($pctLivre% livre)"
    }
} catch {
    Add-Line "  Nao foi possivel consultar volumes."
}
Add-Line ""

# 6. Temperatura (ACPI - quando exposta pelo fabricante)
Add-Line "[TEMPERATURA (SENSOR ACPI)]"
try {
    $temps = Get-CimInstance -Namespace root/wmi -ClassName MSAcpi_ThermalZoneTemperature -ErrorAction Stop
    foreach ($t in $temps) {
        $celsius = [math]::Round(($t.CurrentTemperature / 10) - 273.15, 1)
        Add-Line "  Zona $($t.InstanceName): $celsius C"
    }
} catch {
    Add-Line "  Sensor ACPI nao exposto pelo Windows nesta placa (normal em desktops; checar no BIOS/HWMonitor se necessario)."
}
Add-Line ""

# 7. Bateria (Notebooks)
Add-Line "[BATERIA]"
try {
    $bats = Get-CimInstance Win32_Battery -ErrorAction Stop
    if ($bats) {
        foreach ($b in $bats) {
            Add-Line "  Nome   : $($b.Name)"
            Add-Line "  Carga  : $($b.EstimatedChargeRemaining)% | Status: $($b.Status)"
        }
    } else {
        Add-Line "  Nenhuma bateria detectada (Desktop ou bateria desconectada)."
    }
} catch {
    Add-Line "  Nenhuma bateria detectada."
}

Add-Line ""
Add-Line "===================================================================="
Add-Line "  Laudo gerado automaticamente pela Delaware Informatica."
Add-Line "===================================================================="

$linhas | Out-File -FilePath $caminhoLaudo -Encoding UTF8
Write-Host ""
Write-Host "Laudo salvo em: $caminhoLaudo" -ForegroundColor Green
Pause
