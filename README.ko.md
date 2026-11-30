<div align="center">

<a href="https://usemagpie.ai"><img src="site/public/img/icon-256.png" width="112" alt="magpie"></a>

# magpie

### 모든 구독을 한곳에 모아 어떤 에이전트에서든.

**Claude Code에서 ChatGPT Pro를, Codex에서 Claude Max를, Claude Desktop에서 GLM Coding Plan을 사용하세요.**<br>
이용 중인 구독을 한 번씩 추가하면 모든 에이전트에서 사용할 수 있습니다.<br>
구독을 구매한 에이전트에 관계없이 쓸 수 있고, 한도가 소진되면 다음 구독으로 전환됩니다.

[![릴리스](https://img.shields.io/github/v/release/yetone/magpie-releases?label=release&color=111111)](https://github.com/yetone/magpie-releases/releases/latest) [![스타](https://img.shields.io/github/stars/yetone/magpie?style=flat&color=111111)](https://github.com/yetone/magpie/stargazers) [![Discord](https://img.shields.io/badge/Discord-join-5865F2?logo=discord&logoColor=white)](https://discord.gg/vGSnD3ZKQF) [![라이선스](https://img.shields.io/badge/license-MIT-111111)](LICENSE)<br>
![macOS](https://img.shields.io/badge/macOS-000000?logo=apple&logoColor=white) ![Windows](https://img.shields.io/badge/Windows-0078D4?logo=windows&logoColor=white) ![Linux](https://img.shields.io/badge/Linux-FCC624?logo=linux&logoColor=black) ![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white) ![Termux](https://img.shields.io/badge/Termux-000000?logo=android&logoColor=white)

magpie와 오픈 소스 커뮤니티를 지원하는 [Kimi](https://usemagpie.ai/go/kimi/readme)에 감사드립니다.

<sub>후원사</sub>

<a href="https://usemagpie.ai/go/wandapi/readme"><picture><source media="(prefers-color-scheme: dark)" srcset="site/public/img/sponsor-wandapi-dark.svg"><img src="site/public/img/sponsor-wandapi.svg" width="200" height="50" alt="WandAPI"></picture></a>&emsp;&emsp;<a href="https://usemagpie.ai/go/aigocode/readme"><picture><source media="(prefers-color-scheme: dark)" srcset="site/public/img/sponsor-aigocode-readme-dark.png"><img src="site/public/img/sponsor-aigocode-readme.png" width="200" height="50" alt="AIGoCode"></picture></a><br>
<a href="https://usemagpie.ai/go/modelgo/readme"><picture><source media="(prefers-color-scheme: dark)" srcset="site/public/img/sponsor-modelgo-dark.svg"><img src="site/public/img/sponsor-modelgo.svg" width="200" height="50" alt="ModelGo"></picture></a>&emsp;&emsp;<a href="https://usemagpie.ai/go/x6ai/readme"><picture><source media="(prefers-color-scheme: dark)" srcset="site/public/img/sponsor-x6ai-dark.svg"><img src="site/public/img/sponsor-x6ai.svg" width="200" height="50" alt="x6.ai"></picture></a><br>
<a href="https://usemagpie.ai/go/ccodes/readme"><picture><source media="(prefers-color-scheme: dark)" srcset="site/public/img/sponsor-ccodes-dark.png"><img src="site/public/img/sponsor-ccodes.png" width="200" height="50" alt="Ccode-AI"></picture></a>

**[다운로드](https://usemagpie.ai)** &nbsp;·&nbsp; **[가이드(영어)](https://usemagpie.ai/docs/start)** &nbsp;·&nbsp; **[참조 문서(영어)](docs/reference.md)** &nbsp;·&nbsp; **[플러그인](https://github.com/magpie-community/plugins)** &nbsp;·&nbsp; **[Discord](https://discord.gg/vGSnD3ZKQF)** &nbsp;·&nbsp; [English](README.md) · [简体中文](README.zh-CN.md) · **한국어**

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="site/public/img/agents-dark.png">
  <img src="site/public/img/agents-light.png" width="900" alt="magpie의 에이전트 페이지. 하나의 목록에서 Claude Code에 Kimi K3, Codex에 DeepSeek V4 Pro, Gemini CLI에 GLM-5.3을 선택한 모습">
</picture>

</div>

<br>

## magpie가 나에게 맞을까요?

에이전트마다 설정 파일과 형식이 다르고 키와 기본 URL도 따로 관리합니다. 유료 구독도 보통 해당 에이전트에서만 쓸 수 있습니다. magpie는 이 모든 것을 앱 하나와 로컬 게이트웨이 하나로 관리합니다.

- **이용 중인 요금제를 한곳에 모으세요.** 로그인한 Claude, ChatGPT, Copilot, Gemini, Grok 구독은 물론, 키로 판매되는 코딩 요금제(GLM, Kimi Code, Volcengine, Bailian, StepFun), 종량제 API 키, 로컬 모델까지 모든 에이전트에서 사용할 수 있습니다.
- **어떤 에이전트에서든 원하는 모델을 선택**하세요. 하나의 목록에서 고르면 magpie가 에이전트 설정에서 필요한 키만 바꿉니다.
- **한도가 소진되어도 계속 작업**할 수 있습니다. 같은 공급자의 다음 계정으로 전환하거나 라우팅 그룹에서 다음 모델이나 공급자로 넘어가면 에이전트에 오류가 전달되지 않습니다. 계정이 하나뿐이고 그룹이 없으면 전환할 대상이 없어 오류가 에이전트에 전달됩니다.
- **민감 정보를 공급자에게 보내지 않도록 보호**할 수 있습니다. 기본값은 꺼짐이며, **설정 → 개인정보 보호**에서 마스킹을 켜면 요청이 컴퓨터를 떠나기 전에 프롬프트의 키, 비밀번호, 이메일을 가리고 응답에서 원래 값을 복원합니다.

에이전트, 공급자, 계정 중 하나라도 여러 개 사용한다면 magpie가 적합합니다. 에이전트 하나와 해당 공급자의 구독만으로 충분하다면 굳이 사용할 필요는 없습니다.

macOS, Windows, Linux에서는 메뉴 막대 앱, 창, TUI, 웹 UI, CLI로 사용할 수 있습니다. Docker와 Termux에서도 실행됩니다.

## 빠른 시작

**1 · 설치.** **[usemagpie.ai](https://usemagpie.ai)**에서 앱을 다운로드하거나 다음 명령을 실행하세요.

```sh
curl -fsSL https://usemagpie.ai/install.sh | sh
```

<sub>Mac 빌드는 서명과 공증을 거칩니다. 모든 릴리스 파일에는 GitHub Actions의 빌드 증명(`gh attestation verify <file> -R yetone/magpie-releases`)이 있으며 모든 빌드는 자동으로 업데이트됩니다. Linux에서 스크립트는 데스크톱 앱을 설치합니다. 데스크톱에 WebKitGTK 4.1이 없으면 패키지 관리자로 먼저 설치합니다(sudo에서 비밀번호를 묻습니다). 데스크톱이 없거나 터미널에서 비밀번호를 물을 수 없으면 터미널 빌드를 설치하고 추가할 패키지를 알려 줍니다. `--gui` 또는 `--tui`로 빌드를 선택하세요. 방화벽 뒤에서는 `--proxy` 또는 `--mirror`를 사용하세요. Nix에서는 `nix profile install github:yetone/magpie-releases`를 사용하세요(터미널 빌드는 `#magpie-cli`, Linux와 Apple Silicon Mac 지원, 릴리스마다 업데이트). `go install github.com/yetone/magpie@latest`나 [Docker 이미지](https://usemagpie.ai/docs/docker)로도 설치할 수 있습니다. 제거하려면 `curl -fsSL https://usemagpie.ai/install.sh | sh -s -- --uninstall`을 실행하세요. 에이전트 설정을 복원한 뒤 스크립트로 설치한 항목을 제거합니다. magpie를 이미 삭제했다면 복원에 필요한 magpie를 다운로드합니다. `--purge`를 추가하지 않으면 `~/.config/magpie`의 설정은 유지됩니다.</sub>

**2 · 공급자 추가.** magpie를 열고 **공급자 → 공급자 추가**로 이동하세요. 프리셋을 골라 키를 붙여넣거나 구독 계정으로 로그인하세요.

**3 · 모델 선택.** **에이전트** 페이지에서 각 에이전트가 사용할 모델을 고르세요. 새 세션부터 선택한 모델을 사용합니다.

터미널에서도 모든 작업을 할 수 있습니다.

```sh
magpie provider add deepseek sk-…              # a preset needs only the key
magpie claude deepseek/deepseek-v4-pro          # Claude Code on DeepSeek
magpie codex moonshot/kimi-k2.5                 # Codex on Kimi
magpie group add "Opus anywhere" models=claude/claude-opus-5-5,copilot/claude-opus-5.5 routing=smart
magpie claude group/opus-anywhere               # fails over between subscriptions
magpie save work && magpie use work             # profiles
magpie quota                                    # what's left on every plan
magpie settings set theme dark                  # every Settings switch, from the terminal
magpie tool generate_image "a magpie, watercolour" -o hero.png   # magpie's image, vision and search tools, called directly
magpie tui                                      # the whole thing, in a terminal
```

magpie는 Claude Code와 Codex의 파일, 키체인 등 에이전트의 로그인 정보를 읽어 로그인된 구독을 찾습니다. 읽지 않도록 하려면 설정 → 개인정보 보호 → *구독 계정*을 끄거나 `magpie accounts discovery off`를 실행하세요(`on`으로 다시 켤 수 있습니다). `MAGPIE_NO_ACCOUNTS=1`을 지정하면 저장된 설정을 바꾸지 않고 한 번의 실행에만 계정 검색을 끕니다. API 키를 쓰는 공급자는 이 설정과 관계없이 사용할 수 있습니다.

## 한국어 macOS 앱 릴리스

한국어 앱은 [devonlyian/magpie의 GitHub Releases](https://github.com/devonlyian/magpie/releases)에서 `ko-v` 태그의 최신 버전을 확인합니다. 설정 → 정보에서 업데이트를 확인하고, 다운로드가 끝나면 재시작하여 설치합니다. 앱에 내장된 Ed25519 공개 키로 릴리스 서명을 확인한 뒤 ZIP의 SHA-256과 macOS 코드 서명을 검사합니다.

### 릴리스 만들기

macOS에서 Xcode Command Line Tools, `go.mod`에 지정된 Go 버전, OpenSSL 3, GitHub CLI를 사용합니다. 최초 한 번은 체크아웃 밖에 Ed25519 개인 키를 만들고 파일 권한을 `0600`으로 제한합니다. 이후 릴리스에도 같은 키를 사용해야 기존 앱이 업데이트할 수 있습니다.

```sh
key_dir="$HOME/Library/Application Support/Magpie Korean Release"
key="$key_dir/signing-key.pem"
mkdir -m 700 "$key_dir"
(umask 077; set -o noclobber; openssl genpkey -algorithm ED25519 > "$key")
```

별도 체크아웃에서 배포할 커밋을 빌드합니다. `version`에는 한국어 빌드의 기반이 된 원본 Magpie 릴리스에서 `v`를 뺀 버전 번호를 사용합니다. 예를 들어 원본 태그가 `v0.1.5140`이면 앱 버전은 `0.1.5140`, 포크 릴리스 태그는 `ko-v0.1.5140`입니다. 아래 `key`에는 보관 중인 개인 키 경로를, `commit`에는 포크에 푸시된 빌드 커밋을 지정합니다. `out`은 아직 존재하지 않는 디렉터리여야 합니다.

```sh
version=0.1.5140
out="/tmp/magpie-ko-$version"
bash build/darwin/release-ko.sh "$version" "$key" "$out"
gh release create "ko-v$version" "$out"/magpie-darwin-*.zip \
  "$out/SHA256SUMS" "$out/SHA256SUMS.sig" \
  --repo devonlyian/magpie --target "$commit" --latest --notes-file "$notes"
```

`notes`는 공개할 릴리스 노트 파일입니다. 올리는 파일은 앱 ZIP, 체크섬, 체크섬 서명입니다. 개인 키는 맥에 보관합니다.

## 지원하는 에이전트

<table>
<tr><td>

Claude Code · Claude Desktop · Claude Science · Codex · Gemini CLI · Antigravity CLI · Dim · OpenCode · OpenChamber · MiMo Code · DevEco Code · Pi · oh-my-pi · StepCode · MothX · PenguinHarness · Aside · OmO · Prime Agent · mu · Goose · Cursor CLI · Cursor Private Inference · Zed · VS Code Chat · VS Code Insiders · VSCodium Chat · Zoo Code · JetBrains Air · Air (JetBrains IDEs) · Copilot (JetBrains) · Copilot CLI · Crush · DeepSeek Harness · Reasonix Studio · Command Code · fx · Devin · Hermes Agent · Mister Morph · Kimi Code · jcode · Mistral Vibe · Bub · Qwen Code · Muse Code · Empryo · nanobot · miniQ · Paimon · MiniMax Code · Droid · Cline · Qoder · Qoder CN · Grok Build · Kigi · Grok App · ZCode · WorkBuddy · WorkBuddy AI · CodeBuddy · Pencil · Paseo · OpenPencil · OpenBot · Craft Agents · Tuanjie Cowork · NewMax · LiveAgent · Raycast · Kiro Crew · OpenMausBot · PI-Desktop · T3 Code · OpenHanako · AtomCode · Open Code Review · Snow CLI · Alma · Shelley · Cindy · Lody · AionUi · Cherry Studio · Ante · AstrBot · QwenPaw · OpenClaw · Avibe · Kun · Nowledge Mem

</td></tr>
</table>

magpie는 현재 컴퓨터에 설치된 에이전트만 표시합니다. 일부 에이전트의 설정 방법은 [참조 문서](docs/reference.md#notes-on-some-agents)에 나와 있습니다. 기본 URL을 지정할 수 있는 다른 앱도 게이트웨이를 사용할 수 있습니다.

```sh
export OPENAI_BASE_URL=http://127.0.0.1:3425/v1     OPENAI_API_KEY=magpie
export ANTHROPIC_BASE_URL=http://127.0.0.1:3425     ANTHROPIC_API_KEY=magpie
export GOOGLE_GEMINI_BASE_URL=http://127.0.0.1:3425 GEMINI_API_KEY=magpie
```

## 작동 방식

`127.0.0.1:3425`의 게이트웨이는 OpenAI Chat, OpenAI Responses, Anthropic Messages, Gemini 프로토콜을 지원하고 서로 변환합니다. 스트리밍, 도구 호출, 추론도 지원합니다.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="site/public/img/architecture-dark.svg">
  <img src="site/public/img/architecture.svg" alt="magpie의 구조. 에이전트가 127.0.0.1:3425의 magpie 게이트웨이로 요청을 보내면 라우팅 그룹과 플러그인이 API 키, 구독, 로컬 모델로 연결합니다.">
</picture>


## 주요 기능

### 모든 에이전트에 원하는 모델 연결

값을 클릭하면 추가한 모든 공급자의 모델을 `provider/model` 형식으로 검색할 수 있는 목록이 열립니다. 에이전트 설정을 한 번에 교체하면서 기존 주석, 순서, 서식을 보존합니다. **프로필**을 사용하면 모든 에이전트의 설정을 하나의 이름(예: ‘절약’, ‘집중’)으로 저장하고 한 번에 전환할 수 있습니다. 각 에이전트에서 자주 쓰는 모델 목록도 따로 만들 수 있으며 프로필에 함께 저장됩니다.

<table>
<tr>
<td width="50%">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="site/public/img/panel-dark.png">
  <img src="site/public/img/panel-light.png" alt="메뉴 막대 패널">
</picture>
</td>
<td width="50%">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="site/public/img/picker-dark.png">
  <img src="site/public/img/picker-light.png" alt="모델 선택 메뉴">
</picture>
</td>
</tr>
</table>

### 개인정보 마스킹

에이전트는 읽은 내용을 프롬프트에 넣습니다. `.env`나 설정 파일, 토큰이 담긴 로그도 포함될 수 있습니다. 마스킹을 켜면 magpie가 요청을 보내기 전에 컴퓨터에서 해당 값을 대체 문자열로 바꾸고, 응답에서 원래 값으로 복원합니다. 에이전트와 파일에는 실제 값이 유지되며 공급자에게는 전달되지 않습니다.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="site/public/img/masking-dark.png">
  <img src="site/public/img/masking-light.png" width="900" alt="인사이트 › 마스킹. Claude Code와 Codex에서 magpie를 거쳐 OpenAI, Kimi, DeepSeek로 향한 요청에서 7일간 5,812개의 값이 보호된 현황과 요청별 마스킹 내역">
</picture>

| | |
| :-- | :-- |
| **두 가지 감지 방식** | 규칙으로 식별할 수 있는 값(API 키, 개인 키, 토큰, 이메일, 체크섬이 맞는 카드 번호와 신분증 번호)을 찾습니다. 이름, 주소, 비밀번호처럼 규칙으로 찾기 어려운 값에는 선택적으로 이 컴퓨터의 CPU에서 실행하는 모델을 쓸 수 있습니다(1.6 GB 다운로드). |
| **모든 위치에서 복원** | 값을 `{{API_KEY_k3v9x2mq}}` 같은 대체 문자열로 바꾸고, 응답에서 해당 문자열을 모두 원래 값으로 복원합니다. 스트리밍 텍스트와 도구 호출 인수에서도 복원하므로 에이전트가 실행하는 명령에 실제 키가 들어갑니다. |
| **대화 연속성 유지** | 같은 값은 항상 같은 대체 문자열을 사용하므로 대화, 프롬프트 캐시, 추론 서명이 유효하게 유지됩니다. 한 번 마스킹한 값은 이후 어디에 등장하든 마스킹됩니다. |
| **메모리에만 보관** | 원래 값은 메모리에만 보관합니다. 기록에는 유형, 길이, 앞부분 일부만 남습니다. 마스킹을 켠 상태에서 처리할 수 없으면 요청을 보내지 않고 503을 반환합니다. |
| **결과 확인** | **인사이트 › 마스킹**에서 마스킹을 적용한 모든 요청과 공급자에게 전달한 값을 나란히 볼 수 있습니다. 설정의 **시험해 보기**에서 텍스트가 어떻게 바뀌는지 확인할 수 있습니다. |
| **사용자 규칙** | 민감 정보와 개인정보를 각각 켜고 끄거나 세부 유형(여권 번호, IBAN, MAC 주소, 공인 IP 등)을 선택하고 단어나 패턴을 추가할 수 있습니다. 값을 발견했을 때의 동작도 **마스킹**, **경고**, **차단** 중에서 선택할 수 있습니다. |

모델에는 `{{API_KEY_…}}`만 전달되므로 토큰이 거부된 이유처럼 실제 값이 필요한 작업에는 해당 값을 사용할 수 없습니다. 그런 값은 **마스킹 제외**에 추가하세요. 규칙의 오탐지는 마스킹 페이지에서 확인할 수 있습니다. **설정 → 개인정보 보호**에서 켜기 전까지 마스킹은 꺼져 있습니다. 예시용 도메인(`example.com`, `.test`, `.invalid`)의 이메일 주소는 그대로 둡니다.

### 공급자

프리셋을 고르고 키를 붙여넣으세요. 모델 목록은 공급자에서 가져오며 모델 이름과 추론 수준은 [models.dev](https://models.dev)의 정보로 보완합니다. 오늘 출시된 모델도 다음에 새로고침하면 모델 목록에 표시됩니다.

> **지원 프리셋** Anthropic · OpenAI · Google Gemini · Google Vertex AI · Amazon Bedrock(runtime 및 Mantle) · DeepSeek · Kimi · Zhipu GLM · MiniMax · StepFun · LongCat · Qwen · Baidu Qianfan · Tencent Cloud · Huawei Cloud MaaS · Volcengine Ark · Mistral · Voyage AI · Groq · Nous Portal · xAI · OpenRouter · Vercel AI Gateway · GMI Cloud · Nebius Token Factory · Together · Fireworks · Fireworks Nexus · SiliconFlow · NVIDIA NIM · ModelScope · Ollama · LM Studio 등과 OpenAI 또는 Anthropic 호환 URL.

**가져오기**로 CC Switch, Claude Code, Codex, Alma의 공급자를 가져올 수 있습니다. 공급자 웹사이트의 **[magpie에 추가](https://usemagpie.ai/docs/import)** 링크를 클릭하면 구성을 magpie에 바로 전달할 수 있습니다. 키와 계정마다 별도의 프록시를 지정할 수 있습니다.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="site/public/img/add-dark.png">
  <img src="site/public/img/add-light.png" width="900" alt="공급자 추가 화면. 로그인할 수 있는 구독, 공급사, 중계 서비스, 로컬 서버">
</picture>

### 구독

에이전트에 로그인한 구독의 모델을 magpie가 다른 모든 에이전트에 공급자로 제공합니다. 구독마다 여러 계정을 추가하면 필요할 때 magpie가 다음 계정으로 전환합니다.

- **Claude**는 로컬의 실제 `claude` 바이너리를 실행하고 MCP를 통해 에이전트의 도구를 연결합니다.
- **Codex / ChatGPT** 구독의 모델을 다른 에이전트에서도 사용할 수 있습니다.
- **GitHub Copilot**, **Gemini(Code Assist)**, **Antigravity**(사용자의 agy CLI 사용), **Grok(SuperGrok)** 등을 지원합니다.
- npm에 있는 **OpenCode 인증 플러그인이나 pi 패키지**를 사용할 수 있습니다.

**일일 워밍업**은 지정한 시각에 또는 직전 기간이 갱신되는 즉시 각 Claude 및 ChatGPT 계정의 5시간 한도 기간을 시작합니다.

### 라우팅 그룹

**라우팅 그룹**은 `group/daily-coding`처럼 에이전트에서 모델 하나로 선택할 수 있게 여러 모델을 묶은 것입니다. 게이트웨이는 그룹에 포함된 모델의 키와 계정으로 요청을 분산합니다.

| 모드 | 동작 |
| :-- | :-- |
| **`smart`** | 한도가 남은 구독 중 갱신이 가장 빠른 구독부터 사용해 소진되지 않은 한도의 낭비를 줄입니다. |
| **`order`** | 첫 모델이 응답할 수 없을 때까지 사용한 뒤 다음 모델로 넘어갑니다. |
| **`rotate`** | 대화 차례마다 다음 모델로 넘어갑니다. |
| **`usage`** | 사용량이 가장 적은 모델을 먼저 사용합니다. |
| **`pace`** | 주간 한도 잔량을 갱신까지 남은 시간으로 나눴을 때 시간당 잔량이 가장 많은 계정을 사용합니다. |

공급자의 프롬프트 캐시를 재사용할 가치가 있는 동안에는 **같은 계정에서 대화를 이어갑니다**. 그룹 안에 다른 그룹을 넣을 수 있습니다. **[의도 라우팅](https://usemagpie.ai/docs/intent)**에서는 지정한 소형 모델이 각 대화 차례를 살펴보고 테스트는 성능이 좋은 모델로, 간단한 질문은 비용이 낮은 모델로 보냅니다. 라우팅 화면에 모든 결정이 실시간으로 표시됩니다.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="site/public/img/routing-dark.png">
  <img width="760" src="site/public/img/routing-light.png" alt="라우팅 화면. 에이전트 4개가 magpie를 통해 공급자 7개에 연결된 실시간 현황">
</picture>

<table>
<tr>
<td width="50%">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="site/public/img/intent-trace-dark.png">
  <img src="site/public/img/intent-trace-light.png" alt="의도 라우팅을 적용한 대화 차례의 단계별 설명">
</picture>
</td>
<td width="50%">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="site/public/img/nested-routing-dark.png">
  <img src="site/public/img/nested-routing-light.png" alt="다른 라우팅 그룹을 포함한 라우팅 그룹">
</picture>
</td>
</tr>
</table>

### 플러그인

```sh
magpie plugin add opencode-gemini-auth   # an OpenCode plugin from npm
magpie plugin login google-plugin        # its own sign-in flow, in magpie
```

플러그인은 [Bun](https://bun.sh)에서 실행되며, Bun은 처음 필요할 때 다운로드됩니다. 플러그인이 로그인과 모델 목록 조회, 요청 처리를 담당합니다. 에이전트에서는 다른 공급자의 모델과 같은 방식으로 사용할 수 있습니다. **[magpie-community/plugins](https://github.com/magpie-community/plugins)**에서 찾아보거나 [직접 작성](https://usemagpie.ai/docs/plugins)할 수 있습니다.

플러그인을 **게이트웨이 미들웨어**로 사용할 수도 있습니다. 미들웨어는 모든 에이전트의 요청과 응답을 보는 JavaScript 코드입니다. `onRequest`는 요청을 바꾸거나 거절할 수 있고, `onEvent`는 스트리밍 이벤트마다 호출되며, `onResponse`는 응답 전체를 받습니다. 훅에서 예외가 발생하거나 실행 시간이 초과되면 요청을 원래대로 처리합니다.

```js
// alias.middleware.js — magpie plugin add ./alias.middleware.js
export function onRequest(body, ctx) {
  if (body.model === "fast") return { ...body, model: "deepseek/deepseek-chat" };
}
```

<details>
<summary><b>바로 사용할 수 있는 미들웨어</b>. 대부분 <a href="https://github.com/QuantumNous/new-api">New API</a>의 채널 기능과 같은 JSON을 사용합니다.</summary>

<br>

| 패키지 | 동작 |
| :-- | :-- |
| `param-override` | New API의 `param_override`에 해당합니다. 조건에 따라 요청 필드를 설정, 삭제, 이동, 변경하거나 요청을 거절합니다. |
| `model-map` | New API의 `model_mapping`에 해당합니다. 다른 이름으로 모델을 요청하고 응답에는 원래 요청한 이름을 유지합니다. |
| `system-prompt` | 모든 요청이나 일부 에이전트 또는 모델의 요청에 지정한 시스템 프롬프트를 넣습니다. |
| `word-guard` | New API의 민감 단어 필터입니다. 사용자 요청과 응답의 민감 단어를 가리거나 처리를 거절합니다. |
| `think-tags` | 응답에서 `<think>…</think>`를 추출하거나 `reasoning_content`를 응답에 넣습니다. |

```sh
magpie plugin add @magpie-community/middleware-model-map
magpie plugin options model-map '{"mapping": {"fast": "deepseek/deepseek-chat"}}'
```

플러그인 › 둘러보기 › 게이트웨이 미들웨어에서 찾을 수 있습니다. [게이트웨이 미들웨어](https://usemagpie.ai/docs/plugins#middleware)를 참고하세요.

</details>

### 사용량과 비용

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="site/public/img/usage-dark.png">
  <img src="site/public/img/usage-light.png" width="900" alt="사용량 페이지. 잔액, 토큰, 캐시 적중률, 비용">
</picture>

| | |
| :-- | :-- |
| **토큰과 비용** | 토큰, 캐시 읽기·쓰기, 추론, 호출 횟수와 정가 기준 비용을 달러나 위안으로 확인합니다. 모델마다 요금을 직접 지정할 수 있습니다. |
| **사용 한도** | 모든 키, 구독, 계정의 잔액과 사용 한도 기간을 확인합니다(`magpie quota`). 한도가 많이 남은 채 갱신 시각이 다가오면 알림을 받을 수 있습니다. |
| **세션** | 에이전트의 모든 대화를 비용 및 제목과 함께 확인하고 한 번의 클릭으로 터미널에서 다시 엽니다. |
| **컨텍스트** | 요청별로 컨텍스트 창이 얼마나 찼는지, 캐시에서 가져온 분량과 내용을 확인합니다. |
| **청구 내역** | 계정별 및 업스트림 키별 내역을 확인하고 자체 관측 시스템으로 OTLP를 내보냅니다. |

### 공유

| | |
| :-- | :-- |
| **로컬 네트워크** | *로컬 네트워크에서 공유*를 켜고 각 클라이언트에 이름을 붙인 게이트웨이 키를 발급합니다. 키마다 일간, 주간, 월간 토큰 및 비용 한도를 설정할 수 있습니다. |
| **[원격 magpie](https://usemagpie.ai/docs/remote)** | 노트북에서 데스크톱 magpie의 공급자, 계정, 그룹을 사용하면서 노트북의 에이전트도 연결합니다. |
| **[Docker](https://usemagpie.ai/docs/docker)** | 서버나 NAS에서 `ghcr.io/yetone/magpie`를 실행하고 웹 UI로 관리합니다. |
| **동기화** | 파일로 백업하거나, WebDAV(Nutstore, Nextcloud 등), S3, 암호화된 GitHub 저장소 백업을 통해 컴퓨터 간에 동기화합니다. |

### 그 밖의 기능

- **라이브러리**에서 지침, MCP 서버, 스킬, 하위 에이전트를 한 번만 작성하세요. magpie가 각 에이전트의 형식에 맞춰 파일에 기록하고, 제거할 때는 자신이 기록한 항목만 지웁니다.
- **모든 모델을 위한 웹 검색**을 제공합니다. 자체 검색이 없는 모델은 검색 기능이 있는 공급자나 검색 API(Tavily, Brave, Exa, Firecrawl, You.com, DeepSeek, Volcengine의 Doubao Search, Tencent Cloud의 Yuanbao Search, TinyFish, SearXNG)를 사용할 수 있습니다. 드래그해 순서를 정하고 키를 유지한 채 개별 서비스를 끌 수 있습니다. API 하나에 키를 여러 개 등록하면 번갈아 사용합니다(`pick=order`로 지정하면 순서대로 사용). 최근 거절된 키는 마지막에 시도하며, Tavily 키별 한도 사용량을 설정과 `magpie search`에서 확인할 수 있습니다. 모든 에이전트에서 이 검색 기능을 MCP 서버로 연결해 `web_search` 도구와 URL로 페이지를 읽는 `web_fetch` 도구를 사용할 수 있습니다.
- **이미지와 동영상**을 만들 수 있습니다. 모든 에이전트에서 MCP를 통해 원하는 모델의 이미지 도구를 사용할 수 있으며 Grok 구독이나 MiniMax API 키(MiniMax H3)로 동영상을 생성할 수 있습니다.
- **에이전트 업데이트**를 관리합니다. 에이전트 페이지에 각 CLI의 버전이 표시되며 기존 설치 방식으로 업데이트할 수 있습니다. 아직 설치하지 않은 CLI는 설치 명령을 확인할 수 있습니다.
- **WSL**을 지원합니다. Windows에서는 WSL 배포판의 에이전트도 게이트웨이에 연결하고 세션을 집계합니다.
- **절전 방지**, 밝은 테마와 어두운 테마, [Omarchy](https://omarchy.org)의 시스템 테마를 지원합니다.

## 문서

| | |
| :-- | :-- |
| **[시작하기](https://usemagpie.ai/docs/start)** | 단계별 사용 안내 |
| **[참조 문서](docs/reference.md)** | 모든 에이전트, 공급자 옵션, 게이트웨이 엔드포인트, CLI 명령과 파일 |
| **[플러그인](https://usemagpie.ai/docs/plugins)** | 플러그인 사용 및 개발 |
| **[의도 라우팅](https://usemagpie.ai/docs/intent)** | 요청 내용에 따라 대화 차례별로 라우팅 |
| **[가져오기 링크](https://usemagpie.ai/docs/import)** | 공급자 웹사이트에 넣을 ‘magpie에 추가’ 버튼 |
| **[원격 magpie](https://usemagpie.ai/docs/remote)** | 다른 컴퓨터에서 magpie 한 대의 공급자와 그룹 사용 |
| **[Docker](https://usemagpie.ai/docs/docker)** | 서버나 NAS에서 magpie 실행 |

## 개인정보 보호

프롬프트, 응답, 키, 계정 정보는 사용 중인 공급자에게만 전달됩니다. [개인정보 마스킹](#개인정보-마스킹)을 켜면 그 안의 민감 정보는 공급자에게도 전달되지 않습니다. 정식 릴리스의 magpie는 하루에 한 번 사용 중임을 알립니다. 이때 임의 ID, 버전, 운영체제, 사용 중인 에이전트·공급자·모델을 magpie 내부 ID로 보냅니다(직접 추가한 공급자는 `custom`으로만 표시). 둘러보기에서 설치한 플러그인과 라이브러리 마켓에서 사용하는 MCP 서버는 마켓 ID로, usemagpie.ai에서 가져온 공유 라우팅 그룹은 공유 ID로 보냅니다. 이 ID는 항목별 사용자 수를 표시하는 데 쓰입니다. 공급자 추가 화면이나 플러그인 페이지 상단에 표시되는 파트너별로 하루 동안 표시, 열기, 추가된 횟수와 플러그인 페이지가 열린 횟수도 보냅니다. 이때는 횟수만 전송하며 이름, URL, 계정, 키, 프롬프트, 사용량은 수집하지 않습니다. **설정 → 개인정보 보호**에서 일부 또는 전체 수집을 끌 수 있으며 `DO_NOT_TRACK=1`로도 해제할 수 있습니다. 파트너의 웹사이트와 키 링크는 클릭 수를 집계하는 `usemagpie.ai/go/…`를 거치며, usemagpie.ai는 파트너 목록을 불러온 횟수도 집계합니다. 서버에는 설정과 관계없이 이 요청이 전달되지만 ID나 주소를 보관하지 않습니다. 플러그인, 가져오기 링크, 라이브러리에서 지정한 아이콘은 `usemagpie.ai/api/icon`을 거쳐 가져옵니다. 아이콘 호스트에는 사용자 주소 대신 Cloudflare 주소가 표시됩니다. 서버는 이미지만 전달하며 집계하거나 저장하지 않습니다. 공유한 아티팩트나 라우팅 그룹은 usemagpie.ai에 전송되며 공유를 중지할 때까지 이후 버전도 전송됩니다. 공유 라우팅 그룹에는 직접 추가한 공급자가 `custom`으로 표시되며 키는 포함되지 않습니다. [개인정보 보호 문서](https://usemagpie.ai/docs/privacy)에서 magpie가 자동으로 보내는 모든 항목의 예시와 설정을 확인할 수 있으며, [참조 문서](docs/reference.md#counting-users)에 집계 규칙이 나와 있습니다.

## 커뮤니티

질문이나 아이디어가 있거나 모델이 표시되지 않는다면 **[Discord](https://discord.gg/vGSnD3ZKQF)**에 알려 주세요. 피드백은 Discord에서 받습니다.

**이 저장소는 외부 풀 리퀘스트를 받지 않습니다.** 풀 리퀘스트는 유지관리자만 열 수 있습니다. 수정이나 기능을 원하시면 Discord에서 설명해 주세요. 유지관리자가 구현하겠습니다.

magpie 덕분에 설정 파일을 하나라도 덜 수정했다면 **⭐로 다른 사람도 magpie를 찾을 수 있게 도와주세요.**

<a href="https://star-history.com/#yetone/magpie&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=yetone/magpie&type=Date&theme=dark">
    <img src="https://api.star-history.com/svg?repos=yetone/magpie&type=Date" width="600" alt="시간에 따른 GitHub 스타 수">
  </picture>
</a>

## 라이선스

[MIT](LICENSE)

magpie는 [Apache Magpie](https://magpie.apache.org) 및 [Apache Software Foundation](https://apache.org)과 별개의 프로젝트입니다.
