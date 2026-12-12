# Kit Pós-Formatação & Diagnóstico — Delaware Informática

Este diretório contém dois scripts PowerShell **100% oficiais e transparentes** para acelerar entregas na bancada (Miramar / Domicílio em João Pessoa - PB), sem softwares piratas ou instaladores modificados.

## Arquivos do Kit
- `instalar-essenciais.ps1`: Instala via **Microsoft Winget** (Google Chrome, 7-Zip, VLC, Adobe Acrobat Reader 64-bit e LibreOffice) e ativa o plano de energia de **Alto Desempenho**.
- `diagnostico-rapido.ps1`: Coleta placa-mãe, processador, módulos de RAM, saúde dos discos SSD/HD (`Get-PhysicalDisk`), espaço livre, sensor de temperatura ACPI e status de bateria, exibindo na tela e salvando um arquivo `Laudo-Delaware-*.txt` na Área de Trabalho.

---

## Como usar via Pendrive na Bancada

1. Copie a pasta `kit-bancada-windows` para a raiz do seu pendrive técnico.
2. No computador/notebook recém-formatado (já conectado à internet):
   - Pressione `Win + X` e clique em **Terminal (Administrador)** ou **PowerShell (Administrador)**.
3. Navegue até a letra do pendrive (exemplo `D:` ou `E:`):
   ```powershell
   cd E:\kit-bancada-windows
   ```
4. Libere a execução de scripts **apenas para esta sessão** (não altera a segurança permanente do Windows do cliente):
   ```powershell
   Set-ExecutionPolicy Bypass -Scope Process -Force
   ```
5. Execute o script desejado:
   - Para instalar os programas essenciais e ajustar energia:
     ```powershell
     .\instalar-essenciais.ps1
     ```
   - Para gerar o laudo técnico de hardware (ideal para o Diagnóstico de R$ 30,00 ou entrega final):
     ```powershell
     .\diagnostico-rapido.ps1
     ```

## Observações de Bancada
- Caso o Windows 10/11 recém-instalado ainda não tenha o `winget` atualizado, abra a **Microsoft Store** > Biblioteca > atualizar **Instalador de Aplicativo** antes de rodar `instalar-essenciais.ps1`.
- O arquivo `.txt` gerado pelo `diagnostico-rapido.ps1` pode ser enviado diretamente no WhatsApp do cliente junto com a foto da bancada.
