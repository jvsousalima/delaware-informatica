<#
.SYNOPSIS
    Kit Pos-Formatacao Windows - Delaware Informatica (Joao Pessoa - PB)
.DESCRIPTION
    Instala em lote os aplicativos essenciais do cliente usando exclusivamente
    o gerenciador oficial Microsoft Winget e configura o plano de energia de
    Alto Desempenho. Zero softwares piratas ou instaladores de terceiros.
#>

#Requires -RunAsAdministrator

$ErrorActionPreference = "Continue"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "  DELAWARE INFORMATICA - KIT POS-FORMATACAO (WINGET)" -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ""

# 1. Verifica se o winget esta disponivel no sistema
if (-not (Get-Command winget -ErrorAction SilentlyContinue)) {
    Write-Host "[ERRO] Winget nao encontrado neste Windows." -ForegroundColor Red
    Write-Host "Atualize o 'Instalador de Aplicativo' na Microsoft Store e tente novamente." -ForegroundColor Yellow
    Pause
    exit 1
}

Write-Host "[1/3] Atualizando fontes do Microsoft Winget..." -ForegroundColor Yellow
winget source update | Out-Null

# 2. Lista oficial de softwares essenciais (IDs exatos do repositorio Microsoft)
$pacotes = @(
    @{ Id = "Google.Chrome";                   Nome = "Google Chrome" },
    @{ Id = "7zip.7zip";                       Nome = "7-Zip (Compactador)" },
    @{ Id = "VideoLAN.VLC";                    Nome = "VLC Media Player" },
    @{ Id = "Adobe.Acrobat.Reader.64-bit";     Nome = "Adobe Acrobat Reader (64-bit)" },
    @{ Id = "TheDocumentFoundation.LibreOffice"; Nome = "LibreOffice (Pacote Office Gratuito)" }
)

Write-Host ""
Write-Host "[2/3] Instalando programas essenciais..." -ForegroundColor Yellow

foreach ($pkg in $pacotes) {
    Write-Host " -> Instalando $($pkg.Nome) [$($pkg.Id)]..." -ForegroundColor White
    winget install --id $pkg.Id --exact --silent --accept-package-agreements --accept-source-agreements
    if ($LASTEXITCODE -eq 0) {
        Write-Host "    [OK] $($pkg.Nome) instalado com sucesso." -ForegroundColor Green
    } else {
        Write-Host "    [AVISO] Codigo de retorno $LASTEXITCODE para $($pkg.Nome) (pode ja estar instalado)." -ForegroundColor DarkYellow
    }
}

# 3. Configura o plano de energia para Alto Desempenho
Write-Host ""
Write-Host "[3/3] Configurando plano de energia para Alto Desempenho..." -ForegroundColor Yellow
$highPerfGuid = "8c5e7fda-e8bf-4a96-9a85-a6e23a8c635c"

$planos = powercfg /list | Out-String
if ($planos -notmatch $highPerfGuid) {
    # Caso o Windows (ex.: Modern Standby) oculte o GUID padrao, duplica a partir do esquema padrao
    powercfg /duplicatescheme $highPerfGuid 2>$null | Out-Null
}

powercfg /setactive $highPerfGuid 2>$null
if ($LASTEXITCODE -eq 0) {
    Write-Host "    [OK] Plano de Alto Desempenho ativado." -ForegroundColor Green
} else {
    Write-Host "    [AVISO] Hardware com Modern Standby pode restringir o plano classico. Verifique nas Opcoes de Energia." -ForegroundColor DarkYellow
}

Write-Host ""
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "  CONCLUIDO! Maquina pronta para entrega ao cliente." -ForegroundColor Green
Write-Host "  Delaware Informatica - (83) 98786-5353 | Joao Pessoa - PB" -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan
Pause
