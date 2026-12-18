# 免费开发者服务大全

开发者和开源作者现在有许多提供免费套餐的服务，但要找到所有这些服务并做出明智的决策需要花费时间。

这是一份列出了具有免费开发者套餐的软件（软件即服务、平台即服务、基础设施即服务等）和其他服务的清单。

这个特定清单的范围仅限于基础设施开发者（系统管理员、DevOps 从业者等）可能会觉得有用的内容。我们喜欢所有的免费服务，但最好保持主题相关。有时候这是一条灰色的界线，所以这份清单带有主观性；如果我不接受你的贡献，请不要感到被冒犯。

这份清单是由 1600 多人提交的拉取请求、评审、想法和工作的成果。你也可以通过提交[拉取请求](https://github.com/ripienaar/free-for-dev)来帮助添加更多服务，或移除那些服务内容已变更或已停用的项目。

[![Track Awesome List](https://www.trackawesomelist.com/badge.svg)](https://www.trackawesomelist.com/ripienaar/free-for-dev)

**注意**：这份清单仅针对“即服务”类型的产品，不适用于自托管软件。要符合条件，服务必须提供免费套餐，而不仅仅是免费试用。如果免费套餐有时限，则至少应为一年。我们还从安全角度考虑免费套餐，因此单点登录（SSO）是可以的，但我不会接受那些将 TLS 限制为仅付费套餐的服务。

# 目录


  * [主要云服务商](#主要云服务商)
  * [云管理解决方案](#云管理解决方案)
  * [分析、事件和统计](#分析事件和统计)
  * [APIs, Data and ML](#apis-data-and-ml)
  * [工件仓库](#工件仓库)
  * [BaaS（后端即服务）](#baas后端即服务)
  * [低代码平台](#低代码平台)
  * [CDN 与防护](#cdn-与防护)
  * [持续集成与持续部署](#持续集成与持续部署)
  * [CMS](#cms)
  * [代码生成](#代码生成)
  * [代码质量](#代码质量)
  * [代码搜索与浏览](#代码搜索与浏览)
  * [崩溃和异常处理](#崩溃和异常处理)
  * [地图数据可视化](#地图数据可视化)
  * [托管数据服务](#托管数据服务)
  * [设计和 UI](#设计和-ui)
  * [开发者博客网站](#开发者博客网站)
  * [DNS](#dns)
  * [Docker 相关](#docker-相关)
  * [域名](#域名)
  * [教育和职业发展](#教育和职业发展)
  * [电子邮件](#电子邮件)
  * [功能开关管理平台](#功能开关管理平台)
  * [字体](#字体)
  * [表单](#表单)
  * [生成式 AI](#生成式-ai)
  * [IaaS（基础设施即服务）](#iaas基础设施即服务)
  * [IDE 和代码编辑](#ide-和代码编辑)
  * [国际手机号码验证 API 和 SDK](#国际手机号码验证-api-和-sdk)
  * [问题跟踪和项目管理](#问题跟踪和项目管理)
  * [日志管理](#日志管理)
  * [移动应用分发和反馈](#移动应用分发和反馈)
  * [管理系统](#管理系统)
  * [消息和流](#消息和流)
  * [其他](#其他)
  * [监控](#监控)
  * [PaaS（平台即服务）](#paas平台即服务)
  * [包构建系统](#包构建系统)
  * [支付和账单集成](#支付和账单集成)
  * [隐私管理](#隐私管理)
  * [截图 API](#截图-api)
  * [Flutter 相关和无需 Mac 构建 iOS 应用](#flutter-相关和无需-mac-构建-ios-应用)
  * [搜索](#搜索)
  * [安全与公钥基础设施](#安全与公钥基础设施)
  * [身份验证、授权和用户管理](#身份验证授权和用户管理)
  * [源代码仓库](#源代码仓库)
  * [存储和媒体处理](#存储和媒体处理)
  * [隧道、WebRTC、WebSocket 服务器和其他路由器](#隧道webrtcwebsocket-服务器和其他路由器)
  * [测试](#测试)
  * [团队与协作工具](#团队与协作工具)
  * [翻译管理](#翻译管理)
  * [访问者会话录制](#访问者会话录制)
  * [虚拟主机](#虚拟主机)
  * [评论平台](#评论平台)
  * [远程桌面工具](#远程桌面工具)
  * [其他免费资源](#其他免费资源)

## 主要云服务商

  * [Google Cloud Platform](https://cloud.google.com)
    * [App Engine](https://cloud.google.com/appengine) - 每天 28 小时前端实例，每天 9 小时后端实例
    * [Cloud Firestore](https://cloud.google.com/firestore) - 1GB 存储，每天 50,000 次读取、20,000 次写入、20,000 次删除
    * [Compute Engine](https://cloud.google.com/compute) - 每月 1 个非抢占式 e2-micro、30GB HDD、5GB 快照存储（仅限某些区域）、从北美到所有区域目的地（不包括中国和澳大利亚）的 1 GB 网络出站流量
    * [Cloud Storage](https://cloud.google.com/storage) - 5GB、1GB 网络出站流量
    * [Cloud Shell](https://cloud.google.com/shell) - 基于 Web 的 Linux shell/主 IDE，具有 5GB 持久存储空间。每周限制 60 小时
    * [Cloud Pub/Sub](https://cloud.google.com/pubsub) - 每月 10GB 消息
    * [Cloud Functions](https://cloud.google.com/functions) - 每月 200 万次调用（包括后台调用和 HTTP 调用）
    * [Cloud Run](https://cloud.google.com/run) - 每月 200 万个请求、360,000 GB 秒内存、180,000 vCPU 秒计算时间、每月来自北美的 1 GB 网络出站流量
    * [Google Kubernetes Engine](https://cloud.google.com/kubernetes-engine) - 一个区域集群不收取集群管理费。每个用户节点均按标准 Compute Engine 定价收费
    * [BigQuery](https://cloud.google.com/bigquery) - 每月 1 TB 查询，每月 10 GB 存储
    * [Cloud Build](https://cloud.google.com/build) - 每天 120 分钟构建时间
    * [Google Colab](https://colab.research.google.com/) - 免费的 Jupyter Notebooks 开发环境。
    * [Kaggle](https://www.kaggle.com/) - 具有 4 个 CPU 核心和 30 GB RAM 计算环境的 Jupyter Notebooks，没有任何每周使用限制。通过电话号码验证，可以免费添加 1 个 Nvidia Tesla P100 GPU 或 2 个 Nvidia Tesla T4 GPU，使用限制为每周 30 GPU 小时。通过身份验证 - 1 个具有 96 个 CPU 核心和 330 GB RAM 的 TPU v3-8 免费提供，使用限制为每周 20 小时。查看[技术规格](https://www.kaggle.com/docs/notebooks#technical-specifications)了解更多详情。
    * [ChromeRemoteDesktop](https://remotedesktop.google.com/) - 免费的远程桌面应用程序，对设备数量几乎没有限制，归 Google 所有，因此需要一个 Google 账户。
    * [Google AI Studio](https://aistudio.google.com/) - 免费使用 Gemini 3.5 Flash、Gemini 3 Flash 和 Gemma 4 型号。Flash 免费套餐每分钟提供 5 个请求，每天 20 个请求，每分钟 250k 个输入令牌。同时，Gemma 4 的免费套餐每分钟提供 30 个请求，每天 14.4k 个请求，但每分钟（仅）16k 个输入令牌。
    * 完整、详细的列表 - https://cloud.google.com/free

  * [Amazon Web Services](https://aws.amazon.com)
    * [CloudFront](https://aws.amazon.com/cloudfront/) - 1TB 出站量/月、10M HTTP 请求和 2M 函数调用/月
    * [CloudWatch](https://aws.amazon.com/cloudwatch/) - 10 个自定义指标和警报、1M API 请求、5GB 日志数据摄取和 5GB 日志数据存档
    * [CodeBuild](https://aws.amazon.com/codebuild/) - 每月 100 分钟的构建时间
    * [CodeCommit](https://aws.amazon.com/codecommit/) - 5 个活跃用户、5k 个仓库/账户、50GB 存储/月和 10K 请求/月
    * [CodePipeline](https://aws.amazon.com/codepipeline/) - 1 个活跃管道/月
    * [DynamoDB](https://aws.amazon.com/dynamodb/) - 25GB NoSQL 数据库
    * [Lambda](https://aws.amazon.com/lambda/) - 每月 100 万个请求
    * [SNS](https://aws.amazon.com/sns/) - 每月 100 万次发布
    * [SES](https://aws.amazon.com/ses/) - 3.000 条消息/月（6 个月）
    * [SQS](https://aws.amazon.com/sqs/) - 100 万次消息队列请求
    * 完整、详细的列表 - https://aws.amazon.com/free/

  * [Microsoft Azure](https://azure.microsoft.com)
    * [App Service](https://azure.microsoft.com/services/app-service/) - 10 个 Web、移动或 API 应用（每天 60 CPU 分钟）
    * [Functions](https://azure.microsoft.com/services/functions/) - 每月 100 万次请求
    * [DevTest Labs](https://azure.microsoft.com/services/devtest-lab/) - 支持快速、简单且精简的开发测试环境
    * [Active Directory](https://azure.microsoft.com/services/active-directory/) - 500,000 个对象
    * [Active Directory B2C](https://azure.microsoft.com/services/active-directory/external-identities/b2c/) - 每月 50,000 个存储用户
    * [Azure DevOps](https://azure.microsoft.com/services/devops/) - 5 个活跃用户，无限量私有 Git 仓库
    * [Azure Pipelines](https://azure.microsoft.com/services/devops/pipelines/) - 1 个免费作业，每个作业限时 60 分钟，Linux、macOS 和 Windows 每月 1800 分钟
    * [Microsoft IoT Hub](https://azure.microsoft.com/services/iot-hub/) - 每天 8,000 条消息
    * [Load Balancer](https://azure.microsoft.com/services/load-balancer/) - 750 小时，15GB 数据处理和 5 条规则（12 个月）
    * [Notification Hubs](https://azure.microsoft.com/services/notification-hubs/) - 100 万次推送通知
    * [Bandwidth](https://azure.microsoft.com/pricing/details/bandwidth/) - 15GB 出站流量（12个月）
    * [Cosmos DB](https://azure.microsoft.com/services/cosmos-db/) - 25GB 存储和 1000 RU 的预配吞吐量
    * [Static Web Apps](https://azure.microsoft.com/pricing/details/app-service/static/) - 使用免费 SSL、认证/授权和自定义域名构建、部署和托管静态应用和无服务器函数
    * [Storage](https://azure.microsoft.com/services/storage/) - 100GB LRS 事务（Azure 文件）、5GB Blob 存储、10GB LRS 存档存储、2x64GB SSD（12mo）
    * [Cognitive Services](https://azure.microsoft.com/services/cognitive-services/) - 人工智能/机器学习 API（计算机视觉、翻译、人脸检测、机器人等），免费套餐包含有限的交易次数
    * [Cognitive Search](https://azure.microsoft.com/services/search/#features) - 基于人工智能的搜索和索引服务，免费支持 10,000 份文档
    * [Azure Kubernetes Service](https://azure.microsoft.com/services/kubernetes-service/) - 托管 Kubernetes 服务，免费集群管理
    * [Event Grid](https://azure.microsoft.com/services/event-grid/) - 每月 10 万次操作
    * [Service Bus](https://azure.microsoft.com/products/service-bus/) - 750 小时和 1300 万次操作标准级基本单元（12 个月）
    * 完整、详细的列表 - https://azure.microsoft.com/free/

  * [Oracle Cloud](https://www.oracle.com/cloud/)
    * 计算
       - 2 个基于 AMD 的计算虚拟机，每个虚拟机具有 1/8 OCPU 和 1 GB 内存
       - 2 个基于 Arm 的 Ampere A1 内核和 12 GB 内存，可用作一台虚拟机或最多 2 台虚拟机
       - 当实例被[判定为空闲](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm#compute__idleinstances)时将被回收
    * 块卷 - 2 个卷，总计 200 GB（用于计算）
    * 对象存储 - 10 GB
    * 负载均衡器 - 1 个 10 Mbps 实例
    * 数据库 - 2 个 DB，每个 20 GB
    * 监控 - 5 亿个摄取数据点、10 亿个检索数据点
    * 带宽 - 每月 10 TB 出口，基于 x64 的 VM 上的速度限制为 50 Mbps，基于 ARM 的 VM 上的速度限制为 500 Mbps * 核心数
    * 公共 IP - 2 个用于虚拟机的 IPv4，1 个用于负载均衡器的 IPv4
    * 通知 - 每月 100 万个传递选项，每月发送 1000 封电子邮件
    * 完整、详细的列表 - https://www.oracle.com/cloud/free/

  * [IBM Cloud](https://www.ibm.com/cloud/free/)
    * Cloudant 数据库 - 1 GB 数据存储
    * Db2 数据库 - 100MB 数据存储
    * API Connect - 每月 50,000 次 API 调用
    * 可用性监控 - 每月 300 万个数据点
    * 日志分析 - 500MB 每日日志
    * 完整、详细的列表 - https://www.ibm.com/cloud/free/

  * [Cloudflare](https://www.cloudflare.com/)
    * [应用服务](https://www.cloudflare.com/plans/) - 无限域名的免费 DNS、DDoS 防护、CDN 及免费 SSL、防火墙规则和页面规则、Web 应用防火墙、机器人缓解、免费无限制速率限制 - 每个域名 1 条规则、分析、电子邮件转发
    * [零信任与安全访问服务边缘](https://www.cloudflare.com/plans/zero-trust-services/) - 最多 50 个用户、24 小时活动日志、三个网络位置
    * [Cloudflare Tunnel](https://www.cloudflare.com/products/tunnel/) - 你可以通过隧道将本地运行的 HTTP 端口暴露到 trycloudflare.com 上的随机子域名，使用[快速隧道](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/do-more-with-tunnels/trycloudflare/)，无需账户。[零信任](https://www.cloudflare.com/products/zero-trust/)免费套餐提供更多功能（TCP 隧道、负载均衡、虚拟专用网络）。
    * [Workers](https://developers.cloudflare.com/workers/) - 在 Cloudflare 的全球网络上免费部署无服务器代码 - 每天 10 万次请求。
    * [Workers KV](https://developers.cloudflare.com/kv) - 每天 10 万次读取请求、每天 1000 次写入请求、每天 1000 次删除请求、每天 1000 次列表请求、1 GB 存储数据
    * [R2](https://developers.cloudflare.com/r2/) - 每月 10 GB、每月 100 万次 A 类操作、每月 1000 万次 B 类操作
    * [D1](https://developers.cloudflare.com/d1/) - 每天 500 万行读取、每天 10 万行写入、1 GB 存储
    * [Pages](https://developers.cloudflare.com/pages/) - 在 Cloudflare 快速、安全的全球网络上开发和部署你的 Web 应用。每月 500 次构建、100 个自定义域名、集成 SSL、无限可访问席位、无限预览部署，以及通过 Cloudflare Workers 集成的全栈能力。
    * [Queues](https://developers.cloudflare.com/queues/) - 每月 100 万次操作
    * [TURN](https://developers.cloudflare.com/calls/turn/) - 每月 1TB 免费（出站）流量。

  * [Zoho](https://www.zoho.com) - 最初是一家电子邮件提供商，但现在提供一系列服务，其中一些有免费套餐。有免费套餐的服务列表：
    * [Catalyst by Zoho](https://catalyst.zoho.com) - 平台即服务/全栈云平台，提供慷慨的[免费套餐](https://catalyst.zoho.com/free-tier.html)
    * [Zoho Apptics](https://www.zoho.com/apptics/) - 统一且可操作的产品分析，通过慷慨的永久免费套餐来监控性能、分析用户行为并收集移动、网络和桌面应用程序的反馈。
    * [电子邮件](https://zoho.com/mail) 5 个用户免费。5GB/用户 & 25 MB 附件限制，一个域名。
    * [Zoho Assist](https://www.zoho.com/assist) - Zoho Assist 的永久免费套餐包括一个并发远程支持许可证，以及无限制期限访问 5 台无人值守计算机许可证，可供专业和个人使用。
    * [Sprints](https://zoho.com/sprints) 5 个用户免费，5 个项目 & 500MB 存储。
    * [Docs](https://zoho.com/docs) - 5 个用户免费，1 GB 上传限制 & 5GB 存储。Zoho 办公套件（Writer、Sheets 和 Show）捆绑提供。
    * [Projects](https://zoho.com/projects) - 3 个用户免费，2 个项目 & 10 MB 附件限制。[Bugtracker](https://zoho.com/bugtracker) 适用相同计划。
    * [Connect](https://zoho.com/connect) - 团队协作，25 个用户免费，包含三个群组、三个自定义应用、3 个看板、3 本手册和 10 个集成，以及频道、活动和论坛。
    * [Meeting](https://zoho.com/meeting) - 最多 3 名会议参与者 & 10 名网络研讨会参会者。
    * [Vault](https://zoho.com/vault) - 个人可访问的密码管理。
    * [Showtime](https://zoho.com/showtime) - 又一款用于培训的会议软件，远程会议最多 5 名参会者。
    * [Notebook](https://zoho.com/notebook) - Evernote 的免费替代品。
    * [Wiki](https://zoho.com/wiki) - 三个用户免费，50 MB 存储、无限页面、zip 备份、RSS 和 Atom 订阅源、访问控制和可自定义的 CSS。
    * [Subscriptions](https://zoho.com/subscriptions) - recurring 账单管理，20 个客户/订阅 & 1 个用户免费，所有支付托管由 Zoho 完成。存储最近 40 个订阅指标
    * [Checkout](https://zoho.com/checkout) - 产品账单管理，3 个页面 & 最多 50 笔支付。
    * [Desk](https://zoho.com/desk) - 客户支持管理，三个坐席、私有知识库和电子邮件工单。与 [Assist](https://zoho.com/assist) 集成，提供一名远程技术人员和 5 台无人值守计算机。
    * [Cliq](https://zoho.com/cliq) - 团队聊天软件，100 GB 存储、无限用户、每频道 100 个用户 & 单点登录。
    * [Campaigns](https://zoho.com/campaigns) - 电子邮件营销
    * [Forms](https://zoho.com/forms) - 表单创建器
    * [Sign](https://zoho.com/sign) - 无纸化签名
    * [Surveys](https://zoho.com/surveys) - 在线调查
     * [Bookings](https://zoho.com/bookings) - 预约安排

**[⬆️ 返回顶部](#目录)**

## 云管理解决方案

  * [Brainboard](https://www.brainboard.co) - 协作式解决方案，用于可视化构建和端到端管理云基础设施。
  * [Cloud 66](https://www.cloud66.com/) - 个人项目免费（包括一台部署服务器、一个静态网站），Cloud 66 为你提供在任何云上构建、部署和发展应用所需的一切，无需为"服务器相关的事情"头疼。
  * [Cloud Cost Analyzer](https://cca.dragonfractal.com/) - 通过 92 项自动检查扫描 AWS 和 Azure 是否存在成本浪费，包括空闲 NAT 网关、gp2 卷和过度配置的实例。在只读、开发人员优先的 CLI 中获取节省估算。免费套餐涵盖一个 AWS 账户每次扫描最多 5,000 个资源。付费层添加了资源 ID 和准确的修复步骤。
  * [deployment.io](https://deployment.io) - Deployment.io 帮助开发者在 AWS 上自动化部署。在我们的免费套餐中，开发者（单用户）可以部署无限的静态网站、Web 服务和环境。我们每月提供 10 次免费的作业执行，免费套餐中包含预览和自动部署。
  * [Parsivex](https://www.parsivex.com) - Parsivex 扫描您的 AWS 账户，查找空闲 EC2、未连接的 EBS、超大 RDS、陈旧快照、NAT 网关过度使用等。免费套餐提供对一个 AWS 账户的每月扫描，并返回每月总浪费以及类别细分。付费计划可以访问详细的调查结果和预定的重新扫描。
  * [Pulumi](https://www.pulumi.com/) - 现代基础设施即代码平台，允许你使用熟悉的编程语言和工具来构建、部署和管理云基础设施。
  * [scalr.com](https://scalr.com/) - Scalr 是一款 Terraform 自动化与协作（TACO）产品，用于改进对 Terraform 管理的基础设施和配置的协作和自动化。完整的 Terraform 命令行支持、开放策略代理集成和分层配置模型。无单点登录税费。包含所有功能。每月最多可免费运行 50 次。

**[⬆️ 返回顶部](#目录)**

## 源代码仓库

  * [Bitbucket](https://bitbucket.org/) - 最多 5 个用户的无限公共和私有 Git 仓库，附带用于持续集成/持续部署的 Pipelines
  * [Codeberg](https://codeberg.org/) - 为免费和开源项目提供无限的公共和私有 Git 仓库（无限协作者）。由 [Forgejo](https://forgejo.org/) 提供支持。通过 [Codeberg Pages](https://codeberg.page/) 提供静态网站托管。通过 [Codeberg's CI](https://docs.codeberg.org/ci/) 提供持续集成/持续部署托管。通过 [Codeberg Translate](https://translate.codeberg.org/) 提供翻译托管。包括软件包和容器托管、项目管理和问题追踪
  * [framagit.org](https://framagit.org/) - Framagit 是 Framasoft 的软件锻造平台，基于 Gitlab 软件开发，包括持续集成、静态页面、项目页面和问题追踪。
  * [GitGud](https://gitgud.io) - 无限的私有和公共仓库。永久免费。由 GitLab 和 Sapphire 提供支持。包括持续集成/持续部署、静态托管、容器注册表、项目管理和问题追踪。
  * [GitHub](https://github.com/) - 无限公共仓库和无限私有仓库（无限协作者）。包括持续集成/持续部署、开发环境、静态托管、软件包和容器托管、项目管理和 AI Copilot
  * [gitlab.com](https://about.gitlab.com/) - 最多 5 个协作者的无限公共和私有 Git 仓库。包括持续集成/持续部署、静态托管、容器注册表、项目管理和问题追踪
  * [heptapod.net](https://foss.heptapod.net/) - Heptapod 是 GitLab 社区版的友好分支，提供对 Mercurial 的支持
  * [pijul.com](https://pijul.com/) - 无限的免费开源分布式版本控制系统。其独特功能基于完善的补丁理论，使其易于学习、使用和分发。解决了 git/hg/svn/darcs 的许多问题。
  * [projectlocker.com](https://projectlocker.com) - 一个免费的私有项目（Git 和 Subversion），50 MB 空间
  * [RocketGit](https://rocketgit.com) - 基于 Git 的仓库托管。无限的公共和私有仓库。
  * [savannah.gnu.org](https://savannah.gnu.org/) - 作为免费软件项目（GNU 项目）的协作软件开发管理系统
  * [savannah.nongnu.org](https://savannah.nongnu.org/) - 作为免费软件项目（非 GNU 项目）的协作软件开发管理系统
  * [Upstream](https://upstream.codes/) - 超过 10,000 次推送/秒，最快的 Git 主机。100 个免费仓库，公共或私有，具有 LFS、合并检查、语义代码搜索和 AI

**[⬆️ 返回顶部](#目录)**

## API、数据与机器学习

  * [Abstract API](https://www.abstractapi.com) - 适用于各种用例的 API 套件，包括 IP 地理定位、电话号码验证或电子邮件验证。
  * [AlphaAI](https://alphai.io/developers) - 财经新闻 API 和 MCP 服务器。每篇文章都会进行每个代码的影响分析、一个类别和 1-10 的相关性评分，并且 SEC Form 4 内幕文件会转化为评分事件。免费套餐包括 REST 和 MCP 上每分钟 20 个请求和每天 100 个请求，无需刷卡。
  * [AnyHook](https://anyhook.net) - 入站 Webhook 中继：将 Stripe、GitHub 或 LINE 机器人 Webhook 指向它，它会在传送到处理程序之前存储每个事件，在端点关闭时自动重试，并保留可重播的日志。无需账户即可通过 API 创建端点。免费套餐包括每月 3,000 个活动、1 个应用程序、3 次重试和 3 天保留，无需信用卡。
  * [Apify](https://www.apify.com/) - 网页抓取和自动化平台，可为任何网站创建 API 并提取数据。提供现成的爬虫、集成代理和自定义解决方案。免费套餐每月包含 5 美元平台积分。
  * [APITemplate.io](https://apitemplate.io) - 使用简单的 API 或 Zapier 和 Airtable 等自动化工具自动生成图像和 PDF 文档。无需 CSS/HTML。免费套餐每月提供 50 张图像和三个模板。
  * [APIVerve](https://apiverve.com) - 即时访问超过 430 个 API，这些 API 的构建都考虑到了质量、一致性和可靠性。免费套餐包括每月 200 个积分，无需信用卡。
  * [App AI Gateway](https://appaigateway.com/) - 用于从 iOS 应用程序调用 AI 提供商的网关/代理，无需发送提供商密钥或构建自己的后端。仅允许通过应用程序证明来自真实应用程序的请求，并具有每个用户和每个应用程序的速率限制和预算。免费套餐包括每月 1,000 次请求，无需银行卡。
  * [AssetFeed](https://assetfeed.com/models) - AI 文本检测、OCR、文本嵌入、重新排名和财经新闻分类模型。我们的免费套餐包括 100 个积分，浏览器中的 AI 模型对于某些请求是免费的。
  * [Beeceptor](https://beeceptor.com) - 无代码、基于云的平台，用于模拟和调试多协议 API（REST、SOAP、gRPC 和 GraphQL），提供基于规则逻辑的即时服务器、增删改查与有状态模拟、代理和跨域资源共享管理，以加快集成和测试速度。免费套餐每天包含 50 个请求，并提供一个公共仪表板/端点，任何拥有仪表板 URL 的人都可以查看提交的请求和响应。
  * [Beliq](https://beliq.eu) - 用于电子发票的欧洲 REST API 平台，包括生成、验证和交付电子发票。免费套餐包括每月 20 个实时文档，以及每月 400 个沙盒文档（无需卡）。
  * [BigDataCloud](https://www.bigdatacloud.com/) - 为现代 Web 提供快速、准确且免费（无限或每月最高 1万-5万次）的 API，如 IP 地理定位、反向地理编码、网络洞察、电子邮件和电话验证、客户端信息等。
  * [Brave Search API](https://brave.com/search/api/) - 独立的网络、新闻、图像、视频搜索和AI/LLM上下文API，适用于RAG管道和AI代理。免费套餐包括每月 5 美元的积分（需要信用卡进行验证）。
  * [Browse AI](https://www.browse.ai) - 提取和监控网络上的数据。每月免费 1k 积分，等于 1k 并发请求。
  * [Calendarific](https://calendarific.com) - 覆盖 200 多个国家的企业级公共假期 API 服务。免费套餐每月包括 500 次调用。
  * [Canopy](https://www.canopyapi.co/) - 用于 Amazon.com 产品、搜索和类别数据的 GraphQL API。免费套餐每月包括 100 次调用。
  * [CarAPI.dev](https://carapi.dev) - 全面的汽车数据 API，提供车辆识别码解码、被盗车辆检查、车辆估值、检测数据等功能。免费套餐包括所有 9 个端点共 100 次请求/月。
  * [CatchDoms](https://catchdoms.com) - 来自 16 个市场的过期和即将删除域名列表聚合器，附带搜索引擎优化丰富数据（反向链接、信任流、Wayback 历史记录）和质量评分。免费套餐：10 个已解锁列表、5 个收藏夹、3 个已保存搜索。注册时提供 7 天 Pro 试用，包括完整的 REST API 和 MCP 服务器访问权限。
  * [Cloudmersive](https://cloudmersive.com/) - 实用工具 API 平台，可完全访问广泛的 API 库，包括文档转换、病毒扫描等，每月 600 次调用，仅限北美可用区，最大文件大小 2.5MB。
  * [CometML](https://www.comet.com/site/) - 机器学习运维平台，用于实验跟踪、模型生产管理、模型注册表和完整数据血缘，覆盖从训练到生产的工作流程。个人和学术用户免费。
  * [Commerce Layer](https://commercelayer.io) - 可组合商务 API，可从任何前端构建、下订和管理订单。开发者计划每月允许 100 个订单和最多 1,000 个库存单位免费。
  * [Composio](https://composio.dev/) - 面向 AI 代理和大语言模型的集成平台。在代理互联网中集成超过 200 多个工具。
  * [Context.dev](https://www.context.dev/) - 网页抓取 API，每月 1,000 个 API 积分（1,000 个标准抓取）加上 10,000 个一次性徽标链接请求，无需信用卡。
  * [Conversion Tools](https://conversiontools.io/) - 在线文件转换器，支持文档、图像、视频、音频和电子书。提供 REST API。提供 Node.js、PHP、Python 库。支持最大 50 GB 的文件（付费计划）。免费套餐受文件大小（20MB）和转换次数（每天 30 次、每月 300 次）限制。
  * [cors.dev](https://cors.dev/) - 用于从前端代码调用第三方 API 的 CORS 代理：在任何 HTTPS URL 中添加 `https://proxy.cors.dev/` 前缀。免费，无需注册或 GET 和 HEAD 请求的 API 密钥，每个 IP 每分钟 600 个请求，响应最多 1 MiB，没有每月配额。
  * [Country-State-City Microservice API](https://country-state-city.rebuscando.info/) - API 和微服务，提供广泛的信息，包括国家、地区、省份、城市、邮政编码等。免费套餐每天最多包括 100 次请求。
  * [Coupler](https://www.coupler.io/) - 在应用之间同步的数据集成工具。它可以创建实时仪表板和报告、转换和操作值，以及收集和备份洞察。免费套餐仅限于一个用户、数据连接、数据源和数据目标。还需要手动数据刷新。
  * [CraftMyPDF](https://craftmypdf.com) - 使用拖放编辑器和简单 API 从可重用模板自动生成 PDF 文档。免费套餐每月提供 100 个 PDF 和三个模板。
  * [Crystal Ball Markets rates API](https://crystalballmarkets.com/markets/rates-api) - 按国家/地区划分的汇率、实时市场报价和黄金价格（JSON 格式）。免费，无需注册，每分钟最多 60 个请求。仅需要可见的链接返回信用。
  * [Cube](https://cube.dev/) - Cube 帮助数据工程师和应用开发者从现代数据存储访问数据，将其组织成一致的定义，并将其交付到每个应用程序。使用 Cube 的最快方式是 Cube Cloud，它有一个免费套餐，每天限制为 1,000 次查询。
  * [CurlHub](https://curlhub.io) - 用于检查和调试 API 调用的代理服务。免费套餐每月包括 10,000 次请求。
  * [CurrencyBeacon](https://currencybeacon.com/) - 金融科技应用程序的实时货币数据 API。免费套餐包括每月 5,000 次通话。
  * [CustomJS](https://www.customjs.space) - HTML 到 PDF 或 PDF 到 PNG/文本和 PDF 合并/提取/合并 API。免费套餐每月有 600 个呼叫。
  * [Data Fetcher](https://datafetcher.com) - 无需代码即可将 Airtable 连接到任何应用程序或 API。类似于 Postman 的界面，用于在 Airtable 中运行 API 请求。与数十个应用的预构建集成。免费套餐每月包括 100 次运行。
  * [Dataimporter.io](https://www.dataimporter.io) - 用于连接、清理和将数据导入 Salesforce 的工具。免费套餐每月最多包括 20,000 条记录。
  * [Datalore](https://datalore.jetbrains.com) - Jetbrains 出品的 Python 笔记本。每月包括 10 GB 存储和 120 小时运行时。
  * [DB Designer](https://www.dbdesigner.net/) - 基于云的数据库模式设计和建模工具，免费入门计划包含 2 个数据库模型，每个模型 10 个表。
  * [DB-IP](https://db-ip.com/api/free) - 免费 IP 地理定位 API，每个 IP 每天 1k 次请求。CC-BY 4.0 许可证下的精简数据库也是免费的。
  * [DeepAR](https://developer.deepar.ai) - 适用于任何平台的增强现实人脸滤镜，只需一个 SDK。免费套餐最多提供 10 个月活跃用户（MAU），最多追踪 4 张人脸
  * [Deepnote](https://deepnote.com) - 一种新的数据科学笔记本。Jupyter 兼容实时协作并在云端运行。免费套餐包括无限个人项目、无限基础机器（5GB RAM 和 2vCPU），以及最多 3 名编辑的团队。
  * [Disease.sh](https://disease.sh/) - 一个免费的 API，提供准确的数据，用于构建与新型冠状病毒肺炎相关的实用应用程序。
  * [DocSpring](https://docspring.com) - 填写 PDF 表单、生成 PDF 和 Word 文档并收集电子签名。免费开发者计划包括每月无限量的测试 PDF 和 10 个填充的 PDF。最多 10 个模板、2 个用户和 2 个集成。无需信用卡，也没有时间限制。
  * [Doczilla](https://www.doczilla.app/) - 软件即服务 API，支持直接从 HTML/CSS/JS 代码生成截图或 PDF。免费套餐每月允许 250 份文档。
  * [Doppio](https://doppio.sh/) - 托管 API，使用顶级渲染技术生成和私密存储 PDF 和截图。免费套餐每月允许 400 个 PDF 和截图。
  * [Doqlo](https://doqlo.com/) - 使用网络应用程序或公共 API 从 CSV 批量填写和邮件合并 PDF 表单。免费套餐包括每月 100 个 PDF 输出。
  * [Dynamic Document API](https://dynamicdocumentapi.com/) - 将数据转换为像素完美的 PDF 和图像。免费套餐包括每月 50 次渲染，以及从模板库或您自己的模板中访问 2 个模板。
  * [DynamicDocs](https://advicement.io) - 使用基于 LaTeX 模板的 JSON 转 PDF API 生成 PDF 文档。免费套餐每月允许 50 次 API 调用，并可访问模板库。
  * [Earnings Feed](https://earningsfeed.com/api) - 实时美国证券交易委员会文件、内部交易和机构持股 API。免费套餐包括每分钟 15 次请求。
  * [Estuary](https://estuary.dev/) - 实时数据集成平台，用于 CDC、流式传输和批量数据集成，具有 200 多个托管连接器。免费套餐包括每月 10 GB 的数据移动和最多 2 个连接器实例，没有时间限制，也无需信用卡。
  * [Export SDK](https://exportsdk.com) - PDF 生成器 API，带有拖放模板编辑器，提供 SDK 和无代码集成。免费套餐每月有 250 页、无限用户和三个模板。
  * [Financial Data](https://financialdata.net/) - 股票市场和金融数据 API。免费套餐每天允许 300 次请求。
  * [finlight](https://finlight.me) - 具有实体解析（股票、ISIN）和情绪标记的实时财经新闻 API，可通过 REST、WebSocket、webhooks 和 MCP 服务器使用。免费套餐：REST 和 MCP 上每月 5,000 个请求，文章延迟 12 小时，无需卡片。
  * [Firecrawl](https://www.firecrawl.dev/) - 抓取网站并将其转换为干净的、大语言模型就绪的 Markdown 或结构化数据的 API，处理 JavaScript 渲染、代理和速率限制。免费套餐每月包含 1,000 积分，无需信用卡。
  * [flaky](https://flakyapi.dev) - 模拟 API，您可以在其中粘贴 JSON 并模拟 API 问题，例如延迟、错误、失败的请求和格式错误的响应。没有密钥的情况下每天 1,000 个请求，或者有免费密钥的情况下每天 10,000 个请求。没有付费等级。
  * [Formfeed](https://formfeed.dev) - 使用简单的 API 或 Zapier & Make 等自动化工具从 JSON 生成 PDF 和图像的 API。免费套餐包括每月 100 次免费 PDF 转换。
  * [FraudLabs Pro](https://www.fraudlabspro.com) - 筛查订单交易中的信用卡支付欺诈。这个 REST API 将根据订单的输入参数检测所有可能的欺诈特征。免费微型计划每月有 500 笔交易。
  * [FreeIPAPI](https://freeipapi.com) - 面向商业和非商业用户的免费、快速且可靠的 IP 地理定位 API，提供 JSON 格式
  * [Geolocated.io](https://geolocated.io) - 有多洲服务器的 IP 地理定位 API，提供每天 2,000 次请求的免费套餐。
  * [Hex](https://hex.tech/) - 一个用于笔记本、数据应用和知识库的协作数据平台。免费社区层最多支持五个项目。
  * [Hook0](https://www.hook0.com/) - Hook0 是一个开源的 Webhook 即服务（WaaS），使在线产品易于提供 webhook。每天最多派发 100 个事件，免费保留 7 天历史记录。
  * [Hoppscotch](https://hoppscotch.io) - 一个免费、快速且美观的 API 请求构建器。
  * [HS Ping](https://hsping.com) - 多国 HS（协调制度）和 HTS（协调关税表）代码查询 API，免费套餐每天提供 100 次查询。
  * [huggingface.co](https://huggingface.co) - 为 Pytorch、TensorFlow 和 JAX 构建、训练和部署自然语言处理模型。每月最多 3万输入字符免费。
  * [Insomnia](https://insomnia.rest) - 用于设计和测试 API 的开源 API 客户端，支持 REST 和 GraphQL
  * [Inngest](https://www.inngest.com) - 适用于 TypeScript、Python 和 Go 的持久执行和事件驱动工作流程。爱好计划是免费的，每月执行 50,000 次，5 个并发步骤，摄取 500,000 个事件，无需信用卡。
  * [Invantive Cloud](https://cloud.invantive.com/) - 使用 Invantive SQL 或 OData4（通常是 Power BI 或 Power Query）访问 70 多个（云）平台，如 Exact Online、Twinfield、ActiveCampaign 或 Visma。包括数据复制和交换。面向开发者和实施顾问的免费套餐。特定平台免费，但数据量有限制。
  * [IP Geolocation API by ipwho.org](https://ipwho.org/) - 每天 2,000 次免费请求。快速、企业级 API，非企业价格。受到开发者、企业、政府和教育客户的信赖。服务器分布在 12 多个地区。
  * [IP Geolocation API](https://www.abstractapi.com/ip-geolocation-api) - 来自 Abstract 的 IP 地理定位 API - 允许 1,000 次免费请求。
  * [IPGeolocation.io](https://ipgeolocation.io/) - IP 地理定位 API - 免费的开发者计划包括每天 1,000 个 API 积分，并允许生产和商业使用。
  * [ip-api](https://ip-api.com) - IP 地理定位 API，非商业用途免费，无需 API 密钥，免费套餐从同一 IP 地址限制为每分钟 45 次请求。
  * [IP.City](https://ip.city) - 每天 100 次免费 IP 地理定位请求
  * [IP2Location.io](https://www.ip2location.io/) - 免费增值、快速且可靠的 IP 地理定位 API。获取城市、坐标、互联网服务提供商、自治系统号、自治系统数据等信息。免费套餐每月包括 5万积分。IP2Location.io 还每月提供 500 次免费 WHOIS 和托管域名查询。查看域名注册详情并查找托管在特定 IP 上的域名。升级到付费计划以获得更多功能。
  * [Proxmint GeoIP](https://proxmint.com/tools/ip-lookup)— 免费 IP → 国家/城市/ASN JSON API，无密钥，CORS 开放。MaxMind GeoLite2。
  * [ip2geo.dev](https://ip2geo.dev) - IP 地理定位 API，将 IP 地址转换为位置数据，包括城市、国家、时区、自治系统号和货币。免费套餐每月包括 1,000 次请求。
  * [IP99](https://ip99.com/) - IP 风险和地理定位 API，具有被动 DNS 和证书透明度。无需密钥免费：500 个 IP 查找/天；每天 10 次域名/证书试用查找。
  * [ipaddress.sh](https://ipaddress.sh) - 获取不同[格式](https://about.ipaddress.sh/)的公共 IP 地址的简单服务。
  * [ipapi.is](https://ipapi.is/) - 一个由开发者为开发者打造的可靠 IP 地址 API，拥有最佳的托管检测能力。免费套餐提供 1000 次查询，无需注册。
  * [ipapi](https://ipapi.co/) - Kloudend 公司的 IP 地址定位 API - 一个构建在 AWS 上的可靠地理定位 API，受到财富 500 强公司信赖。免费套餐提供每月 3万次查询（每天 1k 次），无需注册。
  * [ipbase.com](https://ipbase.com) - IP 地理定位 API - 永久免费套餐，每月 150 次请求。
  * [IPDatum](https://www.ipdatum.com) - IPv4/IPv6 地理定位、ASN 和带置信半径的 12 信号 VPN/代理/Tor/云/任播分类 API。免费套餐包括每天 1,000 个请求（无需注册）或每天 50,000 个请求（使用免费 API 密钥）（批量最多 100 个 IP）。
  * [IPinfo](https://ipinfo.io/) - 快速、准确且免费（每月最多 5万次）的 IP 地址数据 API。提供有关地理定位、公司、运营商、IP 范围、域名、滥用联系人等详细信息的 API。所有付费 API 均可免费试用。
  * [IPLocate](https://www.iplocate.io) - IP 地理定位 API，每天最多 1,000 次请求免费。包括代理/虚拟专用网络/托管检测、自治系统号数据、IP 转公司等功能。IPLocate 还提供 CSV 或 GeoIP 兼容 MMDB 格式的免费可下载 IP 转国家和 IP 转自治系统号数据库。
  * [IPTrace](https://iptrace.io) - 一个极其简单的 API，为你的企业提供可靠且有用的 IP 地理定位数据，每月免费 50,000 次查询。
  * [JSON IP](https://getjsonip.com) - 返回请求来源客户端的公共 IP 地址。免费套餐无需注册。使用跨域资源共享，可以直接从浏览器使用客户端 JavaScript 请求数据。对于监控客户端和服务器 IP 变化的服务很有用。无限次请求。
  * [JSON to Table](https://jsontotable.org) - 将 JSON 转换为交互式表格，以便快速查看、编辑和在线共享。
  * [JSON2Video](https://json2video.com) - 一个视频编辑 API，用于以编程方式或无代码方式自动化视频营销和社交媒体视频。
  * [JSONing](https://jsoning.com/api/) - 从 JSON 对象创建一个假的 REST API，并自定义 HTTP 状态代码、标头和响应体。
  * [Jsonpage](https://jsonpage.com/en/) - 法国和其他 13 个国家/地区的公司数据 API（SIREN、SIRET、增值税检查）。免费套餐：每天 1,000 个请求，无需信用卡。
  * [Kardinal](https://kardinal.ai/) - 用于交付和现场服务车队的路线优化 API：具有时间窗口、车辆容量和其他现实世界限制的多车辆路线，也可由人工智能代理使用。免费套餐包括 1,000 次永不过期的停靠点，无需信用卡。
  * [Labelixa](https://labelixa.com) - Zebra ZPL 标签渲染和验证 API 以及浏览器查看器。免费套餐包括匿名渲染配额和条形码生成，无水印，无需卡片。
  * [LayerCall](https://www.layercall.com) - 一次通话即可对 IP、电子邮件、电话、域或设备进行欺诈和信任评分，以及 AI 代理的授权和 Web Bot 身份验证。每月 1,000 次免费查询，无需银行卡。
  * [LoginLlama](https://loginllama.app) - 登录安全 API，用于检测欺诈和可疑登录并通知您的客户。每月 1,000 次登录免费。
  * [Market Data API](https://www.marketdata.app) - 提供股票、期权、共同基金等的实时和历史财务数据。永久免费 API 层允许每天免费进行 100 个 API 请求。
  * [Maxim AI](https://getmaxim.ai/) - 模拟、评估和观察您的人工智能代理。Maxim 是一个端到端评估和可观察平台，可帮助团队可靠地交付 AI 代理，并且速度提高 5 倍以上。独立开发者和小型团队永久免费（3 个席位）。
  * [microlink.io](https://microlink.io/) - 它将任何网站转换为数据，如元标签规范化、美观的链接预览、抓取功能或截图即服务。每天 50 次请求，每天都免费。
  * [Mintlify](https://mintlify.com) - API 文档的现代标准。美观且易于维护的 UI 组件、应用内搜索和交互式游乐场。1 名编辑免费。
  * [MockAPI](https://www.mockapi.io/) - MockAPI 是一个简单的工具，可让您快速模拟 API、生成自定义数据并使用 RESTful 接口执行操作。MockAPI 旨在成为一个原型设计/测试/学习工具。一个项目/每个项目 2 个免费资源。
  * [Mockerito](https://mockerito.com/) - 免费模拟 REST API 服务，提供跨 9 个领域（电子商务、金融、医疗保健、教育、招聘、社交媒体、股票市场、天气和航空）的真实数据。无需强制注册，无需 API 密钥，无限制请求。非常适合前端原型设计、API 测试、学习和教学 Web 开发。
  * [Mockfly](https://www.mockfly.dev/) - Mockfly 是一个值得信赖的 API 模拟和功能标志管理开发工具。通过直观的界面快速生成和控制模拟 API。免费套餐每天提供 500 个请求。
  * [Mocko.dev](https://mocko.dev/) - 免费代理您的 API、选择要在云中模拟的端点并检查流量。加快您的开发和集成测试。
  * [Multi-Exit IP Address Checker](https://ip.alstra.ca/) - 一个免费且简单的工具，用于检查您跨多个节点的退出 IP 地址，并了解您的 IP 在不同的全球区域和服务中的显示方式。对于测试基于规则的 DNS 分割工具（例如 Control D）很有用。
  * [NASdisks Drive Data API](https://www.nasdisks.com/data/) - 免费、无密钥、支持 CORS 的 API，适用于 NAS HDD/SSD 规格、每个型号的 CMR/SMR 分类以及源自 Backblaze Drive Stats 的年度故障率。返回 JSON 或 CSV，CC BY 4.0，无需注册。
  * [Network Data Labs](https://www.networkdatalabs.com) - 具有精确半径和置信度、ASN 和 Tor、已知 VPN、隐私中继和托管信号的 IP 地理定位 API。免费套餐包括每天 1,000 个请求。
  * [News API](https://newsapi.org) - 使用代码在网络上搜索新闻，并获取 JSON 结果。开发人员每天可以免费获得 100 个查询。文章有 24 小时延迟。
  * [nosocial Embed API](https://nosocial.eu/api-docs) - 一个免费的 API，供开发人员在其网站上嵌入来自 X、Instagram、TikTok、YouTube、Bluesky、Threads、Facebook、Telegram、Reddit 和 LinkedIn 的公共帖子。它以 JSON 形式返回嵌入 HTML 和任何所需的脚本。没有 API 密钥，也没有请求限制。
  * [OCR.Space](https://ocr.space/) - OCR API 解析图像和 pdf 文件，并以 JSON 格式返回文本结果。每月 25,000 个请求免费，文件大小限制为 1MB。
  * [Onyxcine PDF API](https://onyxcine.com/pdf) - 从 HTML、Markdown、URL 或 JSON 模板生成 PDF、屏幕截图和 OG 卡。免费套餐包括每月 50 次渲染，可滚动 2 次，无需信用卡。
  * [OpenAPI3 Designer](https://openapidesigner.com/) - 免费直观地创建 Open API 3 定义。
  * [OpenFingerprint](https://openfingerprint.com) - 开源浏览器指纹识别和注册滥用检查，包括服务器端。自行托管或使用托管 API。每月 500 名独立访客免费。
  * [Orshot](https://orshot.com) - 通过 API、n8n、Zapier 和 AI 代理自动生成模板中的视频、PDF 和图像。在可视化编辑器中设计模板（或从 Canva 或 Figma 导入），然后从数据源自动批量生成。免费套餐包括每月 100 个渲染积分。
  * [ogcut](https://ogcut.rjdp.space) - 来自 URL 的屏幕截图和 Open Graph 图像。一个月免费渲染 100 次，缓存的重复次数不算在内。
  * [Parseur](https://parseur.com) - 每月 20 个免费页面：从 PDF、电子邮件中提取数据。人工智能驱动。完整的 API 访问权限。
  * [PDF-API.io](https://pdf-api.io) - PDF 自动化 API、可视化模板编辑器或 HTML 到 PDF、动态数据集成以及使用 API 进行 PDF 渲染。免费套餐附带一个模板，每月 100 个 PDF。
  * [PDFBolt](https://pdfbolt.com) - 以开发人员为中心的 PDF 生成 API，在设计时充分考虑了隐私。它提供受 Stripe 启发的文档，并包含每月 500 次免费 PDF 转换。
  * [Pexafy](https://docs.pexafy.com) - 语义图像搜索 API 涵盖 9 个免费照片源（Unsplash、Pexels、Pixabay、Kaboompics 等），一个 JSON 模式下有超过 900 万张照片，而不是每个源集成一个。简单语言查询、反向图像搜索、颜色、方向和许可过滤器。CORS 在读取端点上开放，因此它从浏览器运行。免费套餐包括每月 5,000 个 API 请求和 1 个密钥，无需应用程序审核。
  * [Pixela](https://pixe.la/) - 免费的日流数据库服务。所有操作均通过API执行。还可以使用热图和折线图进行可视化。
  * [PlanVortex](https://planvortex.com) - 发布 API：在您的所有社交网络（Instagram、Facebook、TikTok、YouTube、LinkedIn 等）中发布、安排、阅读评论或私信。包括用于 AI 代理的 API、webhooks 和 MCP、ChatGPT 上的插件。2 个连接账户永久免费，无限制的帖子和用户以及 API 访问，无需信用卡。
  * [PolyDoc](https://polydoc.tech) - 用于 HTML 到 PDF 和屏幕截图生成的 REST API。包括模板、PDF/A 和 PDF/UA 输出、注重隐私等更多功能。免费套餐包括每月 150 次转换。
  * [Posthook](https://posthook.io) - 安排 webhooks 在未来某个时间触发，并提供自动重试、交付跟踪和故障警报。免费套餐包括每月 1,000 个 Webhooks。
  * [Postman](https://postman.com) - 借助 API 开发协作平台 Postman，简化工作流程并更快地创建更好的 API。永久免费使用邮递员应用程序。Postman 云功能也是永久免费的，但有一定限制。
  * [PrefectCloud](https://www.prefect.io/cloud/) - 数据流自动化的完整平台。免费套餐包括 5 个已部署的工作流程和每月 500 分钟的无服务器计算积分。
  * [Preset Cloud](https://preset.io/) - 托管 Apache Superset 服务。对于最多 5 名用户的团队永远免费，具有无限的仪表板和图表、无代码图表生成器和协作 SQL 编辑器。
  * [Publora](https://publora.com) - 发布 API：通过一次 HTTPS 调用或通过 MCP 从 AI 代理发布或安排到 10 个社交网络。永久免费：每月 15 个帖子，3 个连接账户，除 X 之外的所有网络。
  * [Reducto](https://reducto.ai) - 将任何非结构化文档（PDF、XLSX、JPG、PPTX 等）转换为结构化 JSON 数据。解析、提取数据和编辑 PDF 表单。免费套餐包含 15k 免费积分和即用即付。
  * [Rendi](https://rendi.dev) - FFmpeg API - FFmpeg 的 REST API，在线运行 FFmpeg，无需处理基础设施。免费套餐具有每月处理配额和 4 个可用 vCPU。
  * [Revecto](https://revecto.dev) - HTML 到 PDF API。包括 500 个 PDF/月、2 个模板。
  * [Rizamo](https://rizamo.com) - 社交媒体发布 API：通过 REST、Webhooks 或用于 AI 代理的 MCP 服务器安排和发布到 Instagram、Facebook、TikTok、Threads、YouTube 等，并带有评论收件箱和分析。2 个关联账户永久免费，无限发帖，包含所有功能，无需信用卡。
  * [ROIC.ai](https://www.roic.ai/) - 财务数据 API：超过 68,000 家公司的损益表、资产负债表和现金流量以及财报电话会议记录（带音频和幻灯片）。免费套餐：5 个请求/分钟，2 年历史，无需信用卡。
  * [Simplescraper](https://simplescraper.io) - 每次操作后触发您的 webhook。免费套餐包括 100 个云抓取积分。
  * [Geekflare API](https://geekflare.com/api/) - Geekflare API 可让您将网站抓取到 Markdown、截取屏幕截图、执行 TLS 扫描和 DNS 查找、测试加载时间等。免费套餐每月提供 500 个 API 积分（例如 500 次 DNS 查找、250 次网络抓取或 100 次屏幕截图）。请参阅[信用映射](https://docs.geekflare.com/api/api-credit-mapping)。
  * [SmartParse](https://smartparse.io) - SmartParse 是一个数据迁移和 CSV 到 API 平台，提供节省时间和成本的开发人员工具。免费套餐包括每月 300 个处理单元、浏览器上传、数据隔离、断路器和作业警报。
  * [Sofodata](https://www.sofodata.com/) - 从 CSV 文件创建安全的 RESTful API。上传 CSV 文件并通过其 API 立即访问数据，从而加快应用程序开发速度。免费套餐包括 2 个 API 和每月 2,500 次 API 调用。您不需要信用卡。
  * [Svix](https://www.svix.com/) - Webhook 即服务。每月免费发送多达 50,000 条消息。
  * [Tavily AI](https://tavily.com/) - 用于在线搜索和快速洞察和综合研究的API，具有研究结果的组织能力。免费套餐每月 1000 个请求，无需信用卡。
  * [TemplateFox](https://templatefox.com) - PDF 生成 API，带有可视化模板编辑器、动态数据合并和适用于 7 种语言的 SDK。免费套餐包括每月 60 个 PDF 和 3 个模板。
  * [The IP API](https://theipapi.com/) - IP 地理定位 API，每天有 1000 个免费请求。提供有关 IP 地址位置的信息，包括国家、城市、地区等。
  * [TimeLogic API](https://timelogicapi.com) - 世界时间和时区 API 具有加密签名的 JSON 响应，因此您可以验证时间没有被篡改。按时区、IP 地址或坐标获取当前时间、在区域之间进行转换、检查 DST 更改以及进行工作日日期计算。使用 worldtimeapi.org 的应用程序的 WorldTimeAPI 兼容端点。Free plan includes 10,000 requests/month on all endpoints.
  * [timezone.io](https://www.timezone.io/docs/worldtimeapi) - 任何时区或IP地址的当前时间、UTC偏移量和DST，与关闭的WorldTimeAPI兼容（客户端仅更改主机）。免费，无需 API 密钥或注册，每个 IP 60 个请求/分钟，通过 HTTPS 或纯 HTTP。
  * [TinyMCE](https://www.tiny.cloud) - 富文本编辑API。核心功能免费，无限制使用。
  * [Tomorrow.io Weather API](https://www.tomorrow.io/weather-api/) - 提供免费的天气 API 计划。提供覆盖全球的准确、最新的天气预报、历史数据和天气监测解决方案。
  * [TradingCalendars](https://tradingcalendars.com) - 提供 Market Holidays API 的免费套餐（每天 10 次 API 调用，无卡）。金融科技和市场基础设施的外汇、银行、支付系统和交易所日历，以及通过一个 API 为每个交易所提供实时开放、半天或关闭状态。
  * [Treblle](https://www.treblle.com) - Treble 帮助团队构建、发布和管理 API。具有高级 API 日志聚合、可观察性、文档和调试。您可以免费获得所有功能，但免费套餐每月最多有 25 万个请求的限制。
  * [Trophy](https://trophy.so) - Trophy 是消费者应用程序的游戏化层。使用预构建的 API 和开源 UI 组件来发布成就、连胜、积分、排行榜等。每月最多 1,000 名活跃用户免费。
  * [UniRateAPI](https://unirateapi.com) - 590 多种货币和加密货币的实时汇率。免费套餐提供无限制的 API 调用，非常适合开发人员和金融应用程序。
  * [URLpipe](https://urlpipe.dev) - 在 JavaScript 运行后阅读任何页面：Markdown、屏幕截图、元数据、控制台错误和 Lighthouse 审核。每月免费 1000 个积分。
  * [vatcheckapi.com](https://vatcheckapi.com) - 简单且免费的增值税号验证 API。每月 150 次免费验证。
  * [vatnode](https://vatnode.dev) - 具有 VIES 和国家税务登记后备功能的欧盟增值税号验证 REST API，返回审计记录的官方 VIES 咨询号。每月 100 次验证的免费套餐，无需信用卡。
  * [VPNDetection](https://vpndetection.io) - 适用于任何 IP 地址的 VPN、代理和托管检测 API。免费套餐支持 VPN、Tor 和中继标志、国家/地区和 ASN，没有 API 密钥、注册或每月上限。
  * [WeatherXu](https://weatherxu.com/) - 全球天气数据，包括当前状况、每小时和每日天气预报以及通过我们的 API 发出的天气警报。集成人工智能模型和机器学习系统来分析和组合多个天气模型，以提高预报准确性。免费套餐包括每月 10,000 次 API 调用。
  * [Webhooker](https://webhooker.eu/) - 在德国托管的 Webhook 网关。签名验证、重试、死信队列和重播。免费套餐：每月 10,000 个活动。
  * [WebScraping.AI](https://webscraping.ai) - 简单的 Web Scraping API，具有内置解析、Chrome 渲染和代理。每月 2000 次免费 API 调用。
  * [What Is My IP](https://whatismyip.help) - 一项免费服务，可通过具有不同输出格式的 API 检查您的公共 IPv4 和 IPv6 地址以及相关请求数据，以实现自动化、脚本和网络故障排除。
  * [What The Diff](https://whatthediff.ai) - 人工智能驱动的代码审查助手。免费套餐的每月限额为 25,000 个代币（约 10 个 PR）。
  * [Worklittle](https://docs.worklittle.com) - 职位 API 和 MCP 服务器超过 750 万个开放职位列表：搜索、职位详细信息、公司搜索、平均薪资和市场统计数据。免费，无需刷卡。一个个人密钥每月可免费获得 1,000 个搜索结果、10,000 个职位详细信息调用和 100 个统计调用。
  * [XFlux](https://www.xfluxapi.com) - X/Twitter 读取 REST API（个人资料、搜索、时间线）以及账户监视器。免费套餐：每月 1,000 次 API 调用、1 个监视器、即时 API 密钥。付费套餐的 HTTP webhooks 起价为 19 美元/月。
  * [wolfram.com](https://wolfram.com/language/) - 云端内置基于知识的算法。
  * [wrapapi.com](https://wrapapi.com/) - 将任何网站变成参数化 API。每月 30,000 次 API 调用。
  * [Zipcodebase](https://zipcodebase.com) - 免费邮政编码 API，访问全球邮政编码数据。每月 5,000 个免费请求。
  * [Zuplo](https://zuplo.com/) - 免费的 API 管理平台，用于设计、构建 API 并将其部署到边缘。在几分钟内将 API 密钥身份验证、速率限制、开发人员文档和货币化添加到任何 API。OpenAPI 原生且完全可编程，可使用 Web 标准 api 和 Typescript。免费套餐提供最多 10 个项目、无限的生产边缘环境、每月 100 万个请求和 10GB 出口。
  * [Metashot](https://metashot.io)— Open Graph (OG) 社交预览图像生成 API。通过 URL 参数为 Twitter、LinkedIn 和 Facebook 生成动态 1200×630 图像，并在 Cloudflare Workers 上进行边缘缓存。免费套餐：每月 1,000 次渲染。付费计划 12 美元/月起。
  * [Tinyfish](https://www.tinyfish.ai) - 免费网络搜索和获取 API，有速率限制。

**[⬆️ 返回顶部](#目录)**

## 工件仓库

  * [Gemfury](https://gemfury.com) - 用于 Maven、PyPi、NPM、Go Module、Nuget、APT 和 RPM 仓库的私有和公共工件仓库。公共项目免费。
  * [jitpack.io](https://jitpack.io/) - GitHub 上 JVM 和 Android 项目的 Maven 仓库，公共项目免费。
  * [paperspace](https://www.paperspace.com/) - 构建和扩展 AI 模型，开发、训练和部署 AI 应用程序，免费套餐：公共项目、5Gb 存储、基本实例。
  * [Ravenstash](https://ravenstash.com) - PyPI、npm、Maven、Docker 映像和 Helm 图表的私有注册表，带有受保护的镜像，可阻止已知恶意软件并阻止全新的公开版本。免费套餐：1 个仓库、1 GB 存储、每月 5,000 次工件读取，以及针对个人开发人员的无限带宽。
  * [RepoFlow](https://repoflow.io) - RepoFlow 简化包管理，支持 npm、PyPI、Docker、Go、Helm 等。免费试用，享有 10GB 存储、10GB 带宽、100 个包和云中无限用户，或仅供个人使用的自托管。
  * [RepoForge](https://repoforge.io) - 用于 Python、Debian、NPM 包和 Docker 注册表的私有云托管仓库。开源/公共项目免费套餐。
  * [repsy.io](https://repsy.io) - 1 GB 免费私有/公共 Maven 仓库。

**[⬆️ 返回顶部](#目录)**

## 团队与协作工具

  * [3Cols](https://3cols.com/) - 一个免费的基于云的代码片段管理器，用于个人和协作代码。
  * [BookmarkOS.com](https://bookmarkos.com) - 免费的多合一书签管理器、标签页管理器和任务管理器，位于可自定义的在线桌面中，支持文件夹协作。
  * [Braid](https://www.braidchat.com/) - 专为团队设计的聊天应用。公共访问群组免费，无限用户、历史记录和集成。此外，它还提供可自托管的开源版本。
  * [Calendly](https://calendly.com) - Calendly 是用于连接和安排会议的工具。免费套餐为每位用户提供 1 个日历连接和无限制的会议次数。还提供桌面和移动应用程序。
  * [cally.com](https://cally.com/) - 找到会议的完美时间和日期。使用简单，适合小型和大型团体。
  * [cDox](https://cdox.ca) - 托管在加拿大的私有文档编辑器。使用简洁的公共链接编写、格式化、协作和发布文档。数据绝不会用于 AI 训练。免费套餐包括 50 MB 存储、最多 3 个公共链接，以及导出为 PDF、Word 和 Markdown。
  * [Chanty.com](https://chanty.com/) - Chanty 是 Slack 的另一个替代品。它为小团队（最多 10 人）提供永久免费套餐，具有无限公共和私人对话、可搜索历史、无限 1:1 音频通话、无限语音消息、十个集成和每个团队 20 GB 存储。
  * [DevToolLab](https://devtoollab.com) - 在线开发者工具，提供所有基本工具的免费访问，能够自动保存每个工具的一个条目，标准处理速度和社区支持。
  * [Dexio](https://dexio.wiki) - 所有人工智能代理都可以读写的共享维基，因此每个人工智能代理都从相同的上下文开始，您可以看到他们知道什么。无限的页面和代理，对一名用户免费。
  * [Discord](https://discord.com/) - 带有公共/私人房间的聊天。Markdown 文本、语音、视频和屏幕共享功能。无限用户免费。
  * [Dubble](https://dubble.so/) - 免费的分步指南创建者。截取屏幕截图、记录流程并与您的团队协作。还支持异步屏幕录制。
  * [Duckly](https://duckly.com/) - 与您的团队实时交谈和协作。结对编程，具有 IDE、终端共享、语音、视频和屏幕共享功能。小团队免费。
  * [element.io](https://element.io/) - 基于 Matrix 构建的去中心化开源通信工具。群聊、直接消息、加密文件传输、语音和视频聊天，以及与其他服务的轻松集成。
  * [Enchant](https://www.enchant.com) - 全渠道客户沟通平台。免费套餐包括聊天小部件、电子邮件通讯、链接生物中心等。
  * [evernote.com](https://evernote.com/) - 组织信息的工具。分享您的笔记并与他人一起工作
  * [Fibery](https://fibery.com/) - 连接的工作空间平台。单用户免费，最多 2 GB 磁盘空间。
  * [Fibo](https://fibo.dev) - 一个免费的在线实时敏捷团队 Scrum 扑克工具，允许无限成员估算故事点以加快规划速度。
  * [Fizzy](https://www.fizzy.do/) - 基于看板的项目管理和问题跟踪平台。创建公共看板、设置 webhook、使用卡片标记和跟踪无限用户 - 最多 1000 个项目免费。
  * [flat.social](https://flat.social) - 用于团队会议和欢乐时光社交的交互式可自定义空间。无限会议，最多 8 名并发用户免费。
  * [flock.com](https://flock.com) - 您团队沟通的更快捷方式。免费无限制消息、频道、用户、应用程序和集成
  * [GhostChat](https://ghostchat.dev) - 隐私第一的网站实时聊天小部件（~15KB，无 cookie，无跟踪）。免费套餐包括 1 个网站、无限消息、内置 AI 聊天机器人（每月 25 条回复）、30 天历史记录、Gmail 线程、预设回复和推送通知。无需信用卡。
  * [GitBook](https://www.gitbook.com/) - 用于捕获和记录技术知识的平台 - 从产品文档到内部知识库和 API。个人开发者免费套餐。
  * [GitDailies](https://gitdailies.com) - 您团队在 GitHub 上的提交和拉取请求活动的每日报告。包括推送可视化器、同行认可系统和自定义警报构建器。免费套餐具有无限用户、三个仓库和 3 个警报配置。
  * [gitter.im](https://gitter.im/) - 聊天，适用于 GitHub。无限公共和私人房间，最多 25 人的团队免费
  * [gokanban.io](https://gokanban.io) - 基于语法、无需注册的看板，可快速使用。免费无限制。
  * [Hackmd.io](https://hackmd.io/) - 用于 Markdown 格式文档/文件的实时协作和写作工具。像 Google Docs 一样，但用于 Markdown 文件。免费无限数量的"笔记"，但私人笔记和模板的协作者（被邀请者）数量[将受到限制](https://hackmd.io/pricing)。
  * [Huly](https://huly.io/) - 一体化项目管理平台（替代 Linear、Jira、Slack、Notion、Motion）- 无限用户、每个工作区 10GB 存储、10GB 视频（音频）流量。
  * [Keybase](https://keybase.io/) - Keybase 是 Slack 的 FOSS 替代品；它保护每个人的聊天和文件安全，从家庭到社区到公司。
  * [Knocket](https://trtc.io/solutions/knocket) - 为独立开发者和小型团队提供永久免费的联系层：网站和移动应用程序的实时聊天小部件（iOS/Android/Flutter/React Native via WebView）、可共享的联系页面（带有社交、预订链接和博客的 Linktree 风格）以及统一的 Telegram/电子邮件收件箱。直接从 Telegram 回复（无需仪表板）。会议安排程序、多语言、浅色/深色主题。配套开源人工智能自动回复代理。没有广告，没有座位限制。
  * [Linkinize](https://linkinize.com) - 团队书签管理器，具有标签、多工作区和协作功能。免费套餐包括 4 个工作区和 10 名团队成员。
  * [Lockitbot](https://www.lockitbot.com/) - 在 Slack 中保留和锁定共享资源，如房间、开发环境、服务器等。最多 2 个资源免费
  * [meet.jit.si](https://meet.jit.si/) - 一键式视频对话和屏幕共享，完全免费
  * [MergeMe](https://mergeme.dev/) - MergeMe 将 GitHub/GitLab PR/MR 作为 1 个不断更新的卡直接引入 Slack。它添加了 CI 状态、镜像评论、@提及、提醒等。最多 5 名开发人员和 1 个渠道映射的团队免费。
  * [Miro](https://miro.com/) - 可扩展、安全、跨设备且企业就绪的协作白板，适用于分布式团队。提供免费增值计划。
  * [Notion](https://www.notion.com/) - Notion 是一款笔记和协作应用程序，支持 Markdown，集成了任务、wiki 和数据库。该公司将该应用程序描述为一个用于记笔记、项目管理和任务管理的一体化工作空间。除了跨平台应用程序之外，还可以通过大多数网络浏览器访问它。
  * [Nuclino](https://www.nuclino.com) - 一个轻量级的协作 Wiki，用于您团队的所有知识、文档和笔记。免费套餐包含所有基本功能，最多 50 个项目和 5GB 存储。
  * [OnlineInterview.io](https://onlineinterview.io/) - 免费代码面试平台，带有嵌入式视频聊天、绘图板和在线代码编辑器，您可以在浏览器中编译和运行代码。只需单击即可创建远程面试室。
  * [paste.sh](https://paste.sh/) - 这是一个基于 JavaScript 和 Crypto 的简单粘贴网站。
  * [Pastefy](https://pastefy.app/) - 美观且简单的 Pastebin，可选客户端加密、多标签粘贴、API、高亮编辑器等。
  * [Pendulums](https://pendulums.io/) - Pendulums 是一个免费的时间跟踪工具，通过易于使用的界面和有价值的统计数据帮助您更好地管理时间。
  * [Pin Feed](https://pinfeed.io/) - Pin Feed 是一种网站反馈工具，用于对实时客户端网站进行评论。最多可免费用于 3 个具有 500 MB 存储空间的项目。客户无需账户即可留下反馈。
  * [Proton Pass](https://proton.me/pass) - 密码管理器，具有内置电子邮件别名、2FA 身份验证器、共享和密钥功能。可在 Web、浏览器扩展、移动应用和桌面上使用。
  * [Pullflow](https://pullflow.com) - Pullflow 提供 AI 增强平台，用于跨 GitHub、Slack 和 VS Code 的代码审查协作。
  * [Pumble](https://pumble.com) - 免费团队聊天应用。无限用户和消息历史记录，永久免费。
  * [Raindrop.io](https://raindrop.io) - 适用于 macOS、Windows、Android、iOS 和 Web 的私有且安全的书签应用。免费无限书签和协作。
  * [Reezn.io](https://reezn.io/) - 团队规范驱动的开发工作流程：将审查左移，以便在编写代码之前发现问题，而不是在代码审查中堆积起来。随时构建您的业务知识图，AI 代理将其用于后续功能。免费套餐：3 个席位、1 个项目、5 个功能/月。
  * [Stoat](https://stoat.chat/) - [Discord](https://discord.com/) 的开源替代方案，尊重您的隐私。它还免费提供 Discord 的大多数专有功能。Stoat 是一款安全、快速且 100% 免费的一体化应用程序。每个功能都是免费的。与大多数主流聊天应用程序不同，它们还具有（官方和非官方）插件支持。
  * [Rocket.Chat](https://rocket.chat/) - 开源通信平台，具有全渠道功能、Matrix 联合、与其他应用的桥接、无限消息和完整消息历史记录。
  * [ruttl.com](https://ruttl.com/) - 最好的一体化反馈工具，用于收集数字反馈和审查网站、PDF 和图像。
  * [Screen Sharing via Browser](https://screensharing.net) - 免费屏幕共享工具，直接从浏览器与协作者共享您的屏幕，无需下载或注册。完全免费。
  * [seafile.com](https://www.seafile.com/) - 私有或云存储、文件共享、同步、讨论。云版本只有 1 GB
  * [Sharry](https://sharry.live/) - 通过浏览器共享屏幕，无需下载，无需安装。对于结对编程、演示或远程支持很有用。免费套餐：无账户、5 分钟会话、1 位观看者。
  * [SiteDots](https://sitedots.com/) - 直接在您的网站上分享网站项目的反馈，无需模拟、画布或变通方法。功能完整的免费套餐。
  * [Slab](https://slab.com/) - 面向团队的现代知识管理服务。最多 10 人免费。
  * [slack.com](https://slack.com/) - 无限用户免费，但有一些功能限制
  * [specgit](https://specgit.com/) - 具有实时协作室的可视化编辑器，以便您的整个团队及其代理可以在 GitHub 中的代码旁边跨浏览器、Obsidian 和 MCP 编写文档、规范和看板。通过提交、审核线程和合并，将编辑、内联评论、批准和发布与 GitHub 的本地工作方式连接起来，仅保存您更改的内容。免费提供 1 个仓库，具有无限的协作者、实时编辑和草稿提交，以及每周 5 次发布到主版本。
  * [StatusPile](https://www.statuspile.com/) - 状态页面的状态页面。您能跟踪上游提供商的状态页面吗？
  * [Stickies](https://stickies.app/) - 用于头脑风暴、内容策划和笔记的可视化协作应用。最多 3 个看板免费，无限用户和 1 GB 存储。
  * [MeetBackdrops](https://meetbackdrops.com) - 用于 Zoom、Microsoft Teams 和 Google Meet 视频通话的免费高清虚拟背景。1,000 多个工作室设计的环境，无需注册。
  * [talky.io](https://talky.io/) - 免费群组视频聊天。匿名。点对点。无需插件、注册或付款
  * [Teamcamp](https://www.teamcamp.app) - 适用于软件开发公司的一体化项目管理应用程序。
  * [Teamhood](https://teamhood.com/) - 免费项目、任务和问题跟踪软件。支持带有泳道的看板和完整的 Scrum 实现。具有集成的时间跟踪功能。五名用户和三个项目组合免费。
  * [Teamplify](https://teamplify.com) - 通过团队分析和智能每日站会改进团队开发流程。包括为远程优先团队提供的全功能休假管理。最多 5 人的小团体免费。
  * [TeamSort](https://teamsort.world) - 对共享列表进行投票并对项目进行排名的免费工具。在几秒钟内创建排名选择投票 - 无需注册。
  * [Telegram](https://telegram.org/) - Telegram 适合所有想要快速、可靠消息和通话的人。企业用户和小团队可能喜欢大型群组、用户名、桌面应用程序和强大的文件共享选项。
  * [Tencent RTC](https://trtc.io/) - 腾讯实时音视频 (TRTC) 提供群组音频/视频通话解决方案。首年每月 10,000 分钟免费。
  * [TimeCamp](https://www.timecamp.com/) - 适用于无限用户的免费时间跟踪软件。轻松与 Jira、Trello、Asana 等 PM 工具集成。
  * [tldraw.com](https://tldraw.com) - 免费的开源白板和图表工具，具有智能箭头、对齐、便签和 SVG 导出功能。支持多人协作编辑模式。还提供免费的官方 VS Code 扩展。
  * [transfernow](https://www.transfernow.net/) - 最简单、最快、最安全的界面，用于传输和共享文件。无需强制订阅即可发送照片、视频和其他大文件。
  * [twist.com](https://twist.com) - 一款异步友好的团队沟通应用，对话保持有序且切题。提供免费和无限计划。为符合条件的团队提供折扣。
  * [userforge.com](https://userforge.com/) - 互联的在线角色、用户故事和上下文映射。帮助保持设计和开发同步，最多 3 个角色和两名协作者免费。
  * [UserNote](https://getusernote.com/) - 一个捕获最想要的功能的用户反馈工具，免费支持最多 50 个功能创意和无限投票。
  * [Visual Debug](https://visualdebug.com) - 用于更好的客户-开发者沟通的可视化反馈工具
  * [Webex](https://www.webex.com/) - 视频会议，免费套餐每次会议 40 分钟，最多 100 名参与者。
  * [Webvizio](https://webvizio.com) - 网站反馈工具、网站审查软件和错误报告工具，用于简化直接在实时网站和 Web 应用程序、图像、PDF 和设计文件上的任务的 Web 开发协作。
  * [whereby.com](https://whereby.com/) - 一键式视频对话，免费（前身为 appear.in）
  * [windmill.dev](https://windmill.dev/) - Windmill 是一个开源开发者平台，用于从最少的 Python 和 Typescript 脚本快速构建生产级多步骤自动化和内部应用程序。作为免费用户，您最多可以创建并成为三个非高级工作区的成员。
  * [wistia.com](https://wistia.com/) - 视频托管，具有观看者分析、高清视频交付和营销工具，以帮助了解您的访问者，25 个视频，以及 Wistia 品牌播放器
  * [wormhol.org](https://www.wormhol.org/) - 简单直接的文件共享服务。与任意数量的对等方共享最多 5GB 的无限文件。
  * [Wormhole](https://wormhole.app/) - 与端到端加密共享最多 5GB 的文件，最长 24 小时。对于大于 5 GB 的文件，它使用对等传输直接发送您的文件。
  * [zoom](https://zoom.com/) - 提供安全视频和网络会议插件。免费套餐仅限 40 分钟。
  * [Zulip](https://zulip.com/) - 实时聊天，具有独特的类似电子邮件的线程模型。免费套餐包括 10,000 条可搜索历史消息和最多 5 GB 的文件存储。此外，它还提供可自托管的开源版本。
  * [RightFeature](https://rightfeature.com/) - 轻松收集客户反馈，将客户反馈转化为您的产品路线图。收集、优先排序并交付对用户真正重要的功能。

**[⬆️ 返回顶部](#目录)**

## CMS

  * [Contentful](https://www.contentful.com/) - Headless CMS。云中的内容管理和交付 API。附带一个免费的 Community 空间，包括五名用户、25K 记录、48 种内容类型、2 个语言环境。
  * [Cosmic](https://www.cosmicjs.com/) - Headless CMS 和 API 工具包。开发者免费个人计划。
  * [Crystallize](https://crystallize.com) - 支持电子商务的 Headless PIM。内置 GraphQL API。免费版本包括无限用户、1000 个目录项目、每月 5 GB 带宽和每月 25k API 调用。
  * [DatoCMS](https://www.datocms.com/) - 为小型项目提供免费套餐。DatoCMS 是一个基于 GraphQL 的 CMS。在较低层，您每月有 10 万次调用。
  * [Hygraph](https://hygraph.com/) - 为小型项目提供免费套餐。GraphQL 优先 API。从传统解决方案转向 GraphQL 原生 Headless CMS - 并提供全渠道内容 API 优先。
  * [Prismic](https://www.prismic.io/) - Headless CMS。内容管理界面，具有完全托管和可扩展的 API。Community 计划为一个用户提供无限的 API 调用、文档、自定义类型、资产和语言环境。您下一个项目所需的一切。开放内容/开源项目可获得更大的免费套餐。
  * [Sanity.io](https://www.sanity.io/) - 结构化内容平台，具有开源编辑环境和实时托管数据存储。无限项目。每个项目免费包含无限管理员用户、三名非管理员用户、两个数据集、50 万次 API CDN 请求、10GB 带宽和 5GB 资产。
  * [Squidex](https://squidex.io/) - 为小型项目提供免费套餐。API / GraphQL 优先。开源且基于事件溯源（自动版本化每个更改）。
  * [Storyblok](https://www.storyblok.com) - 适用于开发者和营销人员的 Headless CMS，适用于所有现代框架。Community（免费）层提供管理 API、可视化编辑器、十个源、自定义字段类型、国际化（无限语言/语言环境）、资产管理器（最多 2500 个资产）、图像优化服务、搜索查询、Webhook + 每月 250GB 流量。
  * [TinaCMS](https://tina.io/) - 取代 Forestry.io。开源 Git 支持的 Headless CMS，支持 Markdown、MDX 和 JSON。基本优惠免费，可提供两名用户。
  * [WPJack](https://wpjack.com) - 在不到 5 分钟内在任何云上设置 WordPress！免费套餐包括 1 台服务器、2 个站点、免费 SSL 证书和无限 cron 作业。无时间限制或过期 - 您的网站，您做主。

**[⬆️ 返回顶部](#目录)**

## 代码生成

* [Appinvento](https://appinvento.io/) - 一个免费的无代码应用程序构建器。它提供对自动生成的后端源代码的完全访问权限，并允许无限的 API 和路由。免费套餐包括三个项目和五个表。
* [DhiWise](https://www.dhiwise.com/) - 将 Figma 设计转换为动态 Flutter 和 React 应用程序。其代码生成技术旨在优化工作流程，以构建生产就绪的移动和 Web 体验。
* [Metalama](https://www.postsharp.net/metalama) - 一个特定于 C# 的工具，可在编译期间即时生成样板代码，以保持源代码清洁。它对开源项目免费；其商业友好的免费套餐包括最多三个方面。
* [Supermaven](https://www.supermaven.com/) - 适用于 VS Code、JetBrains 和 Neovim 的高速 AI 代码补全插件。免费套餐提供无限的内联补全，专注于超低延迟。
* [v0](https://v0.app/) - v0 由 Vercel 创建，使用 shadcn/ui 和 Tailwind CSS 生成复制粘贴友好的 React 代码。免费套餐包括每天 7 条消息、设计模式和 GitHub 同步。

**[⬆️ 返回顶部](#目录)**

## 代码质量

  * [beanstalkapp.com](https://beanstalkapp.com/) - 编写、审查和部署代码的完整工作流程），一个用户的免费账户，以及一个具有 100 MB 存储空间的仓库
  * [codacy.com](https://www.codacy.com/) - 针对 PHP、Python、Ruby、Java、JavaScript、Scala、CSS 和 CoffeeScript 的自动化代码审查，对无限的公共和私有仓库免费
  * [Codeac.io](https://www.codeac.io/infrastructure-as-code.html?ref=free-for-dev) - 面向 DevOps 的自动化基础设施即代码审查工具，与 GitHub、Bitbucket 和 GitLab（甚至自托管）集成。除了标准语言外，它还分析 Ansible、Terraform、CloudFormation、Kubernetes 等。（开源免费）
  * [codecov.io](https://codecov.io/) - 代码覆盖率工具 (SaaS)，开源免费，一个免费私有仓库
  * [CodeFactor](https://www.codefactor.io) - 针对 Git 的自动化代码审查。免费版本包括无限用户、公共仓库和一个私有仓库。
  * [CodePeel](https://www.codepeel.com) - GitHub 拉取请求的自动代码审查，可捕获错误并开放修复 PR。永久免费，无限制的公共和私人仓库（每月 30 条评论）。
  * [coderabbit.ai](https://coderabbit.ai) - AI 驱动的代码审查工具，与 GitHub/GitLab 集成。免费套餐包括每小时 200 个文件、每小时 3 次审查和每小时 50 次对话。开源项目永久免费。
  * [CodSpeed](https://codspeed.io) - 在您的 CI 管道中自动化性能跟踪。凭借精确一致的指标，在部署前捕捉性能回归。开源项目永久免费。
  * [coveralls.io](https://coveralls.io/) - 显示测试覆盖率报告，开源免费
  * [deepscan.io](https://deepscan.io) - 高级静态分析，用于自动查找 JavaScript 代码中的运行时错误，开源免费
  * [DeepSource](https://deepsource.com/) - DeepSource 持续分析源代码更改，查找并修复按安全性、性能、反模式、错误风险、文档和风格分类的问题。与 GitHub、GitLab 和 Bitbucket 的本机集成。
  * [DiffText](https://difftext.com) - 立即找出两块代码之间的差异。完全免费使用。
  * [eversql.com](https://www.eversql.com/) - EverSQL - 排名第一的数据库优化平台。自动获得有关您的数据库和 SQL 查询的关键洞察。
  * [gerrithub.io](https://review.gerrithub.io/) - 免费为 GitHub 仓库提供 Gerrit 代码审查
  * [goreportcard.com](https://goreportcard.com/) - Go 项目的代码质量，开源免费
  * [gtmetrix.com](https://gtmetrix.com/) - 优化网站的报告和全面建议
  * [HeyDeer](https://heydeer.ai/) - GitHub 拉取请求的人工智能代码审查。免费套餐包括第一个月 1,000 个积分，之后每月 300 个积分，包括私人仓库。在合理使用的范围内，公共仓库审查是免费的。无需信用卡。
  * [holistic.dev](https://holistic.dev/) - 排名第一的 Postgresql 优化静态代码分析器。性能、安全和架构数据库问题自动检测服务
  * [houndci.com](https://houndci.com/) - 在 GitHub 提交上评论代码质量，开源免费
  * [proofline.sh](https://proofline.sh/) - 针对 GitHub 拉取请求的 AI 代码审查，在连接到部署环境时进行基础设施感知检查。开放仓库永久免费，如果您在任何私人仓库上 BYOK，则无需订阅。
  * [prquorum.com](https://prquorum.com) - AI 代码审查 github 应用程序，每月在 2 个仓库上免费进行 50 次审查
  * [reviewable.io](https://reviewable.io/) - GitHub 仓库的代码审查，公共或个人仓库免费。
  * [scan.coverity.com](https://scan.coverity.com/) - 针对 Java、C/C++、C# 和 JavaScript 的静态代码分析，开源免费
  * [scrutinizer-ci.com](https://scrutinizer-ci.com/) - 持续检查平台，开源免费
  * [semanticdiff.com](https://app.semanticdiff.com/) - 针对 GitHub 拉取请求和提交的编程语言感知差异，公共仓库免费
  * [shields.io](https://shields.io) - 开源项目的质量元数据徽章
  * [SonarQube Cloud](https://sonarsource.com) - Java、JavaScript、C/C++、C#、VB.NET、PHP、Objective-C、Swift、Python、Groovy 甚至更多语言的自动源代码分析，免费开源
* [tomosu.ai](https://tomosu.ai/) - 使用 0-100 生产可靠性指数对仓库或拉取请求进行评分，以及修复建议和合并判决。通过 VS Code/Cursor 插件、Web 扫描和 GitHub 应用 PR 评论免费获取一个仓库（公共或私有）。

**[⬆️ 返回顶部](#目录)**

## 代码搜索与浏览

  * [CodeKeep](https://codekeep.io) - 代码片段版的 Google Keep。组织、发现和共享代码片段，具有强大的代码截图工具，带有预设模板和链接功能。
  * [libraries.io](https://libraries.io/) - 针对 32 种不同包管理器的搜索和依赖更新通知，开源免费
  * [Namae](https://namae.dev/) - 在 GitHub、Gitlab、Heroku、Netlify 等各种网站上搜索您的项目名称是否可用。
  * [tickgit.com](https://www.tickgit.com/) - 显示 `TODO` 注释（和其他标记），以识别值得返回改进的代码区域。

**[⬆️ 返回顶部](#目录)**

## 持续集成与持续部署

  * [appcircle.io](https://appcircle.io) - 企业级移动 DevOps 平台，自动化移动应用的构建、测试和发布商店，以实现更快、更高效的发布周期。免费提供每次构建最多 30 分钟构建时间、每月 20 次构建和 1 次并发构建。
  * [appveyor.com](https://www.appveyor.com/) - Windows 的 CD 服务，开源免费
  * [bitrise.io](https://www.bitrise.io/) - 移动应用的 CI/CD，原生或混合。每月 200 次免费构建，10 分钟构建时间和两名团队成员。OSS 项目获得 45 分钟构建时间、+1 并发和无限团队规模。
  * [Buildkite](https://buildkite.com) - CI 管道，3 名用户和每月 5k 作业分钟免费。测试分析免费
    开发人员层包括每月 10 万次测试执行，并为开源项目提供更多免费内容。
  * [BuildPulse](https://buildpulse.io/products/runners) - GitHub Actions、CircleCI 和 Semaphore 的运行速度更快。每月 3,000 分钟免费，无需信用卡。
  * [bytebase.com](https://www.bytebase.com/) - 数据库 CI/CD 和 DevOps。20 名用户和十个数据库实例以下免费
  * [CircleCI](https://circleci.com/) - 全面的免费套餐，所有功能都包含在针对 GitHub、GitLab 和 BitBucket 仓库的托管 CI/CD 服务中。多种资源类别、Docker、Windows、Mac OS、ARM 执行器、本地运行器、测试拆分、Docker 层缓存和其他高级 CI/CD 功能。每月最多 6000 分钟执行时间免费，无限协作者，私有项目中 30 个并行作业，开源项目最多可获得 80,000 免费构建分钟。
  * [cirun.io](https://cirun.io) - 公共 GitHub 仓库免费
  * [codemagic.io](https://codemagic.io/) - 每月免费 500 构建分钟
  * [deployhq.com](https://www.deployhq.com/) - 1 个项目，每天十次部署（每月 30 构建分钟）
  * [LocalOps](https://localops.co/) - 在 30 分钟内在 AWS/GCP/Azure 上部署您的应用程序。在任何云上设置标准化的应用程序环境，这些环境带有内置的持续部署自动化和高级可观测性。免费套餐允许 1 个用户和 1 个应用程序环境。
  * [Make](https://www.make.com/en) - 工作流自动化工具，可让您使用 UI 连接应用程序并自动化工作流。它支持许多应用程序和最流行的 API。公共 GitHub 仓库免费，免费套餐具有 100 Mb、1000 次操作和 15 分钟的最小间隔。
  * [Mergify](https://mergify.com) - GitHub 的工作流自动化和合并队列 - 公共 GitHub 仓库免费
  * [Nx Cloud](https://nx.dev/ci) - Nx Cloud 通过远程缓存、跨机器的任务分配甚至 e2e 测试运行的自动拆分等功能加速您的 monorepo 在 CI 上的运行。它为最多 30 名贡献者提供免费套餐，包含慷慨的 15 万积分。
  * [RunMyJob](https://runmyjob.io) - 通过实时扩展 Spike 实例更智能地运行 GitHub Actions 和 GitLab CI 管道。免费套餐包括 400 vCPU 分钟、800 GB 分钟和 10 个并发作业，配备高性能运行器（每个作业 12 vCPU 和 32 GB RAM）。
  * [Shipfox](https://www.shipfox.io/) - 让您的 GitHub actions 运行速度提高 2 倍，每月免费 3,000 构建分钟。
  * [Spacelift](https://spacelift.io/) - 基础设施即代码管理平台。免费套餐功能：IaC 协作、Terraform 模块注册表、ChatOps 集成、使用 Open Policy Agent 的持续资源合规性、使用 SAML 2.0 的 SSO，以及访问公共工作池：每月最多 200 分钟
  * [Terramate](https://terramate.io/) - Terramate 是一个用于基础设施即代码 (IaC) 工具（如 Terraform、OpenTofu 和 Terragrunt）的编排和管理平台。最多 2 名用户免费，包括所有功能。
  * [Stategraph](https://stategraph.com) - GitOps 首创的 Terraform 自动化，具有拉取请求驱动的工作流程、通过自托管运行程序进行项目隔离以及有序操作的分层运行。最多 3 位用户免费。
  * [Trigger.dev](https://trigger.dev) - 开源后台作业和人工智能代理平台，任务持久、无超时且实时。免费套餐包括每月 5 美元的计算积分、20 次并发运行、无限任务、5 名团队成员、10 个计划和 1 天的日志保留。

**[⬆️ 返回顶部](#目录)**

## 测试

  * [Appetize](https://appetize.io) - 在这个基于云的 Android 手机/平板电脑模拟器和 iPhone/iPad 模拟器上直接在浏览器中测试您的 Android 和 iOS 应用程序。免费套餐包括两个并发会话，每月 30 分钟使用时间。应用程序大小无限制。
  * [Argos](https://argos-ci.com) - 面向开发者的开源可视化测试。无限项目，每月 5,000 张截图。开源项目免费。
  * [Bencher](https://bencher.dev/) - 一个持续基准测试工具套件，用于捕捉 CI 性能回归。所有公共项目免费。
  * [BugBug](https://bugbug.io/) - 适用于 Web 应用的轻量级测试自动化工具。易于学习，不需要编码。您可以在自己的计算机上免费运行无限测试。您还可以每月额外付费获得云监控和 CI/CD 集成。
  * [checkbot.io](https://www.checkbot.io/) - 浏览器扩展，测试您的网站是否遵循 50 多项 SEO、速度和安全最佳实践。针对较小网站的免费套餐。
  * [Checkly](https://checklyhq.com) - 面向现代 DevOps 的代码优先综合监控。以传统提供商几分之一的价格监控您的 API 和应用。由监控即代码工作流和 Playwright 提供支持。为开发者提供慷慨的免费套餐。
  * [CORS-Tester](https://cors-error.dev/cors-tester/) - 一个面向开发者和 API 测试人员的免费工具，用于检查 API 是否已为给定域启用 CORS 并找出差距。获得可操作的洞察。
  * [cypress.io](https://www.cypress.io/) - 针对在浏览器中运行的任何内容的快速、简单且可靠的测试。Cypress Test Runner 始终免费且开源，没有任何限制。Cypress Dashboard 为开源项目提供最多 5 名用户免费。
  * [defectly.ai](https://defectly.ai) - 用于登台或任何较低环境的 AI 浏览器测试器，您拥有该环境并拉取请求预览部署，并对提交进行通过/失败检查，并针对每个错误进行 GitHub 问题。公共仓库免费扫描；私人仓库以免费的欢迎积分开始。
  * [Emuly](https://emuly.xyz) - 在云端免费运行 Android 模拟器。它使用您的免费 G​​itHub Codespaces 配额。
  * [everystep-automation.com](https://www.everystep-automation.com/) - 记录并重放在 Web 浏览器中执行的所有步骤并创建脚本，免费但选项较少
  * [gridlastic.com](https://www.gridlastic.com/) - Selenium Grid 测试，免费套餐最多 4 个并发 selenium 节点/10 次网格启动/每月 4,000 测试分钟
  * [katalon.com](https://katalon.com) - 提供一个测试平台，可以帮助不同规模和不同测试成熟度水平的团队，包括 Katalon Studio、TestOps（+ 可视化测试免费）、TestCloud 和 Katalon Recorder。
  * [Keploy](https://keploy.io/) - Keploy 是面向开发者的功能测试工具包。记录 API 调用会生成 API 的 E2E 测试（KTests）和模拟或存根（KMocks）。开源项目免费。
  * [Lastest](https://lastest.cloud) - 快速交付。不要破坏东西。AI 支持的可视化验证和您真正可以信赖的测试。永久免费套餐：1 个项目，每月 500 运行器分钟，1 次并发运行，无需信用卡。
  * [loadmill.com](https://www.loadmill.com/) - 通过分析网络流量自动创建 API 和负载测试。每月免费模拟最多 50 个并发用户长达 60 分钟。
  * [lost-pixel.com](https://lost-pixel.com) - 针对您的 Storybook、Ladle、Histoire 故事和 Web 应用的全面可视化回归测试。无限团队成员，开源完全免费，每月 7,000 次快照。
  * [OpenWebhook](https://openwebhook.co) - 临时 webhook URL 和实时检查器。没有注册。事件历史记录保留在浏览器中。自定义 slugs 和远程转发是付费的。
  * [pagegym.com](https://pagegym.com) - 加载行为和页面速度分析和优化工具。免费套餐提供每天 10 次测试、每周 5 次实验以及每月 15 GB 的最大摄取数据。
  * [percy.io](https://percy.io) - 为任何 Web 应用、静态站点、样式指南或组件库添加可视化测试。无限团队成员、演示应用和无限项目，每月 5,000 次快照。
  * [qase.io](https://qase.io) - 面向开发和 QA 团队的测试管理系统。管理测试用例、组合测试运行、执行测试、跟踪缺陷和衡量影响。免费套餐包括所有核心功能，有 500MB 可用于附件，最多 3 名用户。
  * [Repeato](https://repeato.app/) - 基于计算机视觉和 AI 的无代码移动应用测试自动化工具。
    适用于本机应用程序、flutter、react-native、web、ionic 以及更多应用程序框架。免费套餐仅限 iOS 10 次测试和 Android 10 次测试，但包含付费计划的大部分功能，包括无限制的测试运行。
  * [Requestly](https://requestly.com/) - 开源 Chrome 扩展，用于拦截、重定向和模拟 HTTP 请求。
    具有[调试器](https://requestly.com/products/web-debugger/)、[模拟服务器](https://requestly.com/products/mock-server/)、[API 客户端](https://requestly.com/products/api-client/)和[会话录制](https://requestly.com/products/session-book/)功能。重定向 URL、修改 HTTP 标头、模拟 API、注入自定义 JS、修改 GraphQL 请求、生成模拟 API 端点、录制带有网络和控制台日志的会话。免费套餐最多创建 10 条规则。开源免费。
  * [Sample Files](https://mzeeshan.me/tools/sample-files) - 跨视频、音频、文档和存档格式的免费测试文件集合，对于测试和质量检查很有用。
  * [seotest.me](https://seotest.me/) - 免费的页面 SEO 网站测试器。每天 10 次免费网站抓取。有用的 SEO 学习资源和关于如何改进任何网站的页面 SEO 结果的建议，无论技术如何。
  * [Sherlo](https://sherlo.io) - React Native 应用程序的视觉回归测试。免费套餐：每月 1,000 个快照，iOS 和 Android 模拟器。
  * [snippets.uilicious.com](https://snippets.uilicious.com) - 它就像 CodePen，但用于跨浏览器测试。UI-licious 允许您像用户故事一样编写测试，并提供一个免费平台 - UI-licious Snippets - 允许您在 Chrome 上运行无限测试，无需注册，每次测试运行最多 3 分钟。发现了一个 bug？您可以将唯一的 URL 复制到您的测试中，以向您的开发人员准确展示如何重现该 bug。
  * [SSR (Server-side Rendering) Checker](https://www.crawlably.com/ssr-checker/) - 通过视觉比较页面的服务器渲染版本与常规版本来检查任何 URL 的 SSR（服务器端渲染）。
  * [stateofpixel](https://stateofpixel.com) - 在合并之前捕获 UI 回归。您的 CI 使用 Playwright、Storybook 或任何编写 PNG 的工具截取屏幕截图，并且有人批准拉取请求中的每个更改。开源且可自行托管。释放高达 10 GB 的空间。
  * [testingbot.com](https://testingbot.com/) - Selenium 浏览器和设备测试，[开源免费](https://testingbot.com/open-source)
  * [Testspace.com](https://testspace.com/) - 用于发布自动化测试结果的仪表板，以及使用 GitHub 将手动测试实现为代码的框架。该服务[对开源免费](https://github.com/marketplace/testspace-com)，每月计入 450 个结果。
  * [tesults.com](https://www.tesults.com) - 测试结果报告、发布记录和测试用例管理，以及用于 AI 代理的 MCP 服务器。免费套餐包含无限用户、5 个目标、每次运行最多 100 个测试用例以及 30 天的结果历史记录。开源项目的免费标准计划。
  * [UI Verify](https://uiverify.ai) - 针对 Storybook、Playwright 和 Vitest 的视觉回归测试，专为编码代理而构建。每月免费 10,000 个快照，无需信用卡。开源项目每月 50,000。
  * [UseWebhook.com](https://usewebhook.com) - 从浏览器捕获和检查 webhook。转发到本地主机，或从历史记录中重放。免费使用。
  * [Vaadin](https://vaadin.com) - 使用 Java 或 TypeScript 构建可扩展的 UI，并使用集成的工具、组件和设计系统更快地迭代、更好地设计并简化开发过程。无限项目，五年免费维护。
  * [VibeView](https://vibeview.io) - 基于浏览器的 iOS、Android、Apple TV 和 Android TV 模拟器，具有基于录制流程或简单语言指令的人工智能驱动的测试自动化。免费套餐包括两个并发会话和每月 30 分钟的流媒体。使用您自己的 API 密钥可以绕过附带的 AI 使用积分。
  * [VisualCI](https://visualci.com) - PDF、屏幕截图、JSON、HTML 和文本的视觉回归和快照测试；您的编码代理会审查 MCP 上的每个更改。免费套餐：每月 25,000 个积分（每个检查快照 1 个积分，每个图像差异 10 个积分）。公共开源项目每月免费获得 1,000,000 个积分。
  * [webhook.site](https://webhook.site) - 使用自定义 URL 验证 webhook、出站 HTTP 请求或电子邮件。临时 URL 和电子邮件地址始终免费。
  * [websitepulse.com](https://www.websitepulse.com/tools/) - 各种免费的网络和服务器工具。
  * [kogiQA](https://kogiqa.com) - 一个无需选择器即可运行的 Web UI 自动化工具。每个开发者每月获得 500 次操作免费。

**[⬆️ 返回顶部](#目录)**

## 安全与公钥基础设施

  * [aikido.dev](https://www.aikido.dev) - 一体化应用安全平台，涵盖 SCA、SAST、CSPM、DAST、密钥、IaC、恶意软件、容器扫描、EOL 等。免费套餐包括两名用户、扫描 10 个仓库、1 个云、2 个容器和 1 个域。
  * [CertAvert](https://certavert.com/monitoring) - 监控任何端口上的 SSL/TLS 证书，检查过期、链问题、吊销、主机不匹配。监控 25 个域名，所有功能均免费，获取到期通知、电子邮件、Slack、Teams 或 Discord。注册无需信用卡。
  * [CertKit](https://www.certkit.io/certificate-management) - 管理 SSL 证书的颁发、续订和监控。搜索证书透明度日志。测试版后 3 个证书和 1 名用户免费。
  * [CertObserver CT Search](https://certobserver.com/ct-search) - 查找记录在证书透明度日志中的公共 SSL/TLS 证书。CT 搜索免费，但 CT 监控不免费。
  * [CertPost](https://www.certpost.ai) - 端口 443 或自定义端口 (SMTP/IMAP) 上的实时 SSL/TLS 证书监控。在线读取所提供的证书、全链验证，并在到期前通过电子邮件或 Webhook 发出警报。免费套餐包括 3 个永久监控的证书。
  * [Chainguard](https://www.chainguard.dev/) - 强化的、最小化的容器镜像和软件供应链安全平台。Starter 计划是免费的，无需信用卡：五个用户、五个容器映像、50,000 个依赖项拉取和每月 100 GB 的工件存储。
  * [Corgea](https://corgea.com/) - 免费的自主安全平台，可在 20 多种语言和框架中发现、验证和修复不安全的代码和包。免费套餐包括 1 名用户和 2 个仓库。
  * [crypteron.com](https://www.crypteron.com/) - 云优先、对开发者友好的安全平台，防止 .NET 和 Java 应用中的数据泄露
  * [ctlogs.dev](https://ctlogs.dev/) - 在网站上或通过 JSON API 按域、子域、组织、IP 地址、序列号或指纹搜索 TLS 证书的公共证书透明度记录。用于非商业用途的免费 API 密钥：10,000 个积分/月，100 个请求/小时。一次一个请求，涵盖当前有效或过去 90 天内过期的证书。
  * [CyberChef](https://gchq.github.io/CyberChef/) - 一个简单、直观的 Web 应用，用于分析和解码/编码数据，无需处理复杂的工具或编程语言。就像密码学和加密的瑞士军刀。所有功能都可以免费使用，没有限制。如果您想自托管，它是开源的。
  * [CyberShield Studio](https://cybershieldstudio.com/) - 电子商务商店运营商和开发商的安全监控。每周扫描 JavaScript 更改或注入、在同意之前进行跟踪、安全标头设置以及易受攻击的客户端库和 WordPress 插件。免费套餐监控 1 家商店（主页 + 结账路径），具有 30 天的历史记录。无需信用卡。
  * [DJ Checkup](https://djcheckup.com) - 使用这个免费的自动化检查工具扫描您的 Django 站点的安全漏洞。从 Pony Checkup 网站分叉而来。
  * [Doppler](https://doppler.com/) - 通用密钥管理器，用于应用程序密钥和配置，支持同步到各种云提供商。五名用户免费，具有基本访问控制。
  * [Dotenv](https://dotenv.org/) - 快速安全地同步您的 .env 文件。停止通过 Slack 和电子邮件等不安全渠道共享您的 .env 文件，再也不会丢失重要的 .env 文件。最多 3 名队友免费。
  * [GitGuardian](https://www.gitguardian.com) - 通过自动化密钥检测和修复，将密钥排除在源代码之外。扫描您的 git 仓库，查找 350 多种类型的密钥和敏感文件 - 个人和 25 名或更少开发者的团队免费。
  * [HasMySecretLeaked](https://gitguardian.com/hasmysecretleaked) - 免费搜索公共 GitHub 仓库、要点、问题和评论中的 2000 万个暴露的秘密
  * [Have I been pwned?](https://haveibeenpwned.com) - 用于获取违规信息的 REST API。
  * [HimitsuShell](https://himitsushell.com) - shell 脚本 DRM 编译器，使用嵌入式 shell 解释器和反调试（替代 shc）将 shell 脚本转换为混淆的二进制文件。免费无限网络版。
  * [hostedscan.com](https://hostedscan.com) - 针对 Web 应用程序、服务器和网络的在线漏洞扫描器。每月十次免费扫描。
  * [Infisical](https://infisical.com/) - 开源平台可让您管理整个团队和基础设施中的开发人员机密：从本地开发到临时/生产第三方服务。最多 5 名开发者免费。
  * [inspect.software](https://inspect.software/) - 自动化开源仓库审核的公共记录：安全状况、可维护性、依赖关系运行状况和恶意包检查，以及版本化方法和等级徽章。免费套餐：完全访问所有已发布的报告、自动覆盖公共利益阈值以上​​的仓库（≥500 颗星、≥50 个分叉或组织拥有的≥250 颗星）、可嵌入徽章以及低于阈值仓库的 100 个起始积分（5 次检查）。
  * [Internet.nl](https://internet.nl) - 测试现代互联网标准，如 IPv6、DNSSEC、HTTPS、DMARC、STARTTLS 和 DANE
  * [IntoDNS.ai](https://intodns.ai) - DNS 和电子邮件安全分析器，可检查 SPF、DKIM、DMARC、DNSSEC、BIMI、MTA-STS 和 40 多个黑名单，并提供人工智能驱动的解释和修复建议。100% 免费，无需注册。
  * [letsencrypt.org](https://letsencrypt.org/) - 免费 SSL 证书颁发机构，其证书受到所有主要浏览器的信任
  * [meterian.io](https://www.meterian.io/) - 监控 Java、Javascript、.NET、Scala、Ruby 和 NodeJS 项目的依赖项中的安全漏洞。一个私人项目免费，开源项目不受限制。
  * [Mozilla Observatory](https://observatory.mozilla.org/) - 查找并修复站点中的安全漏洞。
  * [Otterwatch](https://otterwatch.dev/) - 每日 SSL/TLS 证书监控：到期警报（30/7/1 天）、链和 OCSP 吊销检查以及证书透明度颁发历史记录。5 个域名永久免费，无需信用卡。
  * [pkgscan.dev](https://pkgscan.dev) - 用于 npm、PyPI、VS Code 扩展、Cargo、Maven、NuGet、RubyGems、Go 和 AI 代理技能的多引擎供应链扫描仪。检查恶意软件和已知漏洞，包括无需上传的哈希查找。免费套餐：每月 5 次扫描并提供完整结果。
  * [Protectumus](https://protectumus.com) - 适用于 PHP 的免费网站安全检查、网站防病毒和服务器防火墙 (WAF)。免费套餐中注册用户的电子邮件通知。
  * [Public Cloud Threat Intelligence](https://cloudintel.himanshuanand.com/) - 针对公共云基础设施的高可信度妥协指标 (IOC)，部分内容可在 github 上获取 (https://github.com/unknownhad/AWSAttacks)。完整列表可通过 API 获取
  * [Safety](https://www.getsafety.com/) - Python、JavaScript 和 Docker 依赖项的软件供应链安全。免费套餐涵盖单个用户每月 1 个代码库和 100 次扫描，用于非商业用途。
  * [qualys.com](https://www.qualys.com/community-edition) - 查找 Web 应用程序漏洞，审核 OWASP 风险
  * [SikkerKey](https://sikkerkey.com) - 机器验证的机密管理器，包括 2 个项目、2 个引导机器、20 个机密和 7 天免费审核日志保留。
  * [Smart Grow Vault](https://vault.smart-grow.app/) - 用于管理环境变量和机密的安全企业级平台。免费套餐包括每个项目最多 3 个应用程序和 150 个机密。
  * [Socket](https://socket.dev) - 为个人开发者、小型团队和开源项目提供免费的供应链安全。包括免费的应用程序和防火墙 CLI 工具，可保护您的代码免受易受攻击和恶意依赖项的影响。检测 70 多个供应链风险指标。
  * [ssllabs.com](https://www.ssllabs.com/ssltest/) - 对任何 SSL Web 服务器的配置进行深入分析
  * [SubdomainWatch](https://www.subdomainwatch.com/) - 攻击面监控和 CI/CD 接管防护。免费的独立 DNS 扫描器、具有 SARIF 导出功能的 GitHub Action 以及持续资产监控层。
  * [Sucuri SiteCheck](https://sitecheck.sucuri.net) - 免费网站安全检查和恶意软件扫描程序
  * [TestTLS.com](https://testtls.com) - 测试 SSL/TLS 服务的安全服务器配置、证书、链等。不限于 HTTPS。
  * [Topscan.me](https://topscan.me/free-plan) - SaaS漏洞扫描平台。免费：每周对一台主机进行一次完整的基础设施扫描，对其周围的一切进行发现和攻击面、一个仓库、一个用户、修复结果和安全评分。
  * [tridentstack.com](https://tridentstack.com) - Windows、macOS 和 Linux 端点的补丁、漏洞和合规性管理。最多 200 个端点永久免费，包含所有功能，无需信用卡。
  * [Virgil Security](https://virgilsecurity.com/) - 用于在数字解决方案中实施端到端加密、数据库保护、物联网安全等的工具和服务。对于最多 250 个用户的应用程序免费。
  * [semgrep](https://semgrep.dev) - 使用 SAST 和 SCA 扫描代码中的安全问题和易受攻击的依赖项。免费套餐包括最多 10 个贡献者和 10 个私人仓库（无限制的公共仓库）。
  * [SnapEnv](https://snapenv.io/) - 开发团队的安全环境变量管理器。AES-256-GCM 静态加密、CLI、Kubernetes 运算符和审核日志。免费套餐永久包含 3 个项目、3 个成员和每个项目 3 个环境。

**[⬆️ 返回顶部](#目录)**

## 身份验证、授权和用户管理

  * [360username](https://360username.com/) - 一个免费工具，可在 90 多个社交平台上搜索用户名，找到匹配的个人资料。
  * [Aserto](https://www.aserto.com) - 面向应用程序和 API 的细粒度授权即服务。最多 1000 个 MAU 和 100 个授权器实例免费。
  * [asgardeo.io](https://wso2.com/asgardeo) - 无缝集成 SSO、MFA、无密码认证等。包括前端和后端应用的 SDK。最多 1000 个 MAU 和 5 个身份提供商免费。
  * [Auth0](https://auth0.com/) - 托管 SSO。免费套餐包括 25,000 个 MAU、无限制社交连接、自定义域名等。
  * [Authgear](https://www.authgear.com) - 几分钟内为您的应用带来无密码、OTP、2FA、SSO。包含所有前端。最多 5000 个 MAU 免费。
  * [Authress](https://authress.io/) - 身份验证登录和访问控制，任何项目都有无限的身份提供商。Facebook、Google、Twitter 等。前 1000 次 API 调用免费。
  * [Authy](https://authy.com) - 多设备双因素认证（2FA），支持备份。可直接替代 Google Authenticator。最多 100 次成功认证免费。
  * [Cerbos Hub](https://www.cerbos.dev/product-cerbos-hub) - 完整的授权管理系统，用于编写、测试和部署访问策略。细粒度授权和访问控制，每月最多 100 个活跃主体免费。
  * [Clerk](https://clerk.com) - 用户管理、身份验证、2FA/MFA、用于登录、注册、用户个人资料等的预构建 UI 组件。免费套餐包括无限应用、每个应用 50,000 MRU 限制、3 个仪表板席位等。
  * [Cloud-IAM](https://www.cloud-iam.com/) - Keycloak 身份和访问管理即服务。最多 100 个用户和一个领域免费。
  * [Descope](https://www.descope.com/) - 高度可定制的 AuthN 流程，支持无代码和 API/SDK 两种方式，每月 7,500 个活跃用户免费，50 个租户（最多 5 个 SAML/SSO 租户）。
  * [duo.com](https://duo.com/) - 网站或应用的双因素认证（2FA）。十个用户免费，所有认证方法、无限集成、硬件令牌。
  * [Frontegg](https://frontegg.com) - B2B SaaS 的客户身份：身份验证、SSO/SCIM、MFA、RBAC 和多租户用户管理。免费套餐包括 7,500 个 MAU
  * [Kinde](https://kinde.com/) - 简单、强大的身份验证，可在几分钟内与您的产品集成。7,500 个免费 MAU，满足您入门所需的一切。
  * [logintc.com](https://www.logintc.com/) - 通过推送通知进行双因素认证（2FA），十个用户免费，支持 VPN、网站和 SSH
  * [Logto](https://logto.io/) - 开发、保护和管理您产品的用户身份 - 包括身份验证和授权。最多 5,000 个 MAU 免费，提供开源自托管选项。
  * [MojoAuth](https://mojoauth.com/) - MojoAuth 让您在几分钟内轻松在 Web、移动或任何应用上实现无密码身份验证。
  * [Okta](https://developer.okta.com/signup/) - 用户管理、身份验证和授权。最多 100 个月活跃用户免费。
  * [Ory](https://ory.sh/) - AuthN/AuthZ/OAuth2.0/零信任托管安全平台。永久免费的开发者账户，包含所有安全功能、无限团队成员、200 个日活跃用户和 25k/月权限检查。
  * [Permit.io](https://permit.io) - 授权即服务提供商平台，为可扩展微服务启用 RBAC、ABAC 和 ReBAC，具有实时更新和无代码策略 UI。1000 个月活跃用户免费套餐。
  * [Phase Two](https://phasetwo.io) - Keycloak 开源身份和访问管理。免费领域最多 1000 个用户、最多 10 个 SSO 连接，利用 Phase Two 的 Keycloak 增强容器，其中包括 [组织](https://phasetwo.io/product/organizations/) 扩展。
  * [PropelAuth](https://propelauth.com) - 几行代码即可立即向任何规模的公司销售，最多 200 个用户和 10k 事务性邮件免费（带有水印品牌："由 PropelAuth 提供支持"）。
  * [Scalekit](https://scalekit.com) - 面向 B2B SaaS 的企业级 SSO（SAML、OIDC）、SCIM 配置和社交登录。免费套餐包括 100 万 MAU、100 个组织、1 个 SSO 连接和 1 个 SCIM 连接。
  * [Hexclave](https://stack-auth.com) - 开源身份验证并不糟糕。对开发人员最友好的解决方案，只需五分钟即可开始使用。免费自行托管，或提供托管 SaaS 版本，每月有 10,000 个免费活跃用户。
  * [Stytch](https://www.stytch.com/) - 一体化平台，提供用于身份验证和防欺诈的 API 和 SDK。免费套餐包括 10,000 个月活跃用户、无限组织、5 个 SSO 或 SCIM 连接以及 1,000 个 M2M 令牌。
  * [SuperTokens](https://supertokens.com/) - 开源用户身份验证，原生集成到您的应用中 - 让您快速入门，同时控制用户和开发者体验。最多 5000 个 MAU 免费。
  * [Unkey](https://www.unkey.com/) - 开源API密钥管理和速率限制平台。每月最多可免费处理 100,000 个请求和 100 个活动 API 密钥，并可完全访问密钥创建、撤销和速率限制功能。
  * [WorkOS](https://workos.com/) - 免费的用户管理和身份验证，最多 100 万 MAU。支持邮箱+密码、社交认证、Magic Auth、MFA 等。
  * [ZITADEL Cloud](https://zitadel.com) - 一站式用户和访问管理，为您服务，支持多租户（B2B）用例。最多 25,000 个已认证请求免费，包含所有安全功能（OTP、无密码、策略等不设付费墙）。


**[⬆️ 返回顶部](#目录)**

## 移动应用分发和反馈

  * [Appho.st](https://appho.st) - 移动应用托管平台。免费套餐包括 5 个应用、每月 50 次下载，最大文件大小为 100 MB。
  * [BetaLobby](https://betalobby.com) - 面向 Android 开发人员的封闭测试平台，可在 16 名开发人员团队中分发预发布的 Google Play 版本、验证安装并跟踪 14 天的每日签入，以满足 12 名测试人员的生产要求。免费，无付费计划。
  * [Diawi](https://www.diawi.com) - 直接将 iOS 和 Android 应用部署到设备。免费套餐：应用上传、密码保护链接、1 天过期、10 次安装。
  * [GetUpdraft](https://www.getupdraft.com) - 分发移动应用进行测试。免费套餐包括 1 个应用项目、3 个应用版本、500 MB 存储和每月 100 次应用安装。
  * [InstallOnAir](https://www.installonair.com) - 无线分发 iOS 和 Android 应用。免费套餐：无限上传、私人链接、访客 2 天过期、注册用户 60 天过期。
  * [Loadly](https://loadly.io) - iOS 和 Android 测试版应用分发服务，提供完全免费的服务，无限下载、高速下载和无限上传。
  * [DistApp](https://distapp.app) - 管理和分发 Android、iOS 和桌面应用程序。对于测试人员或自我分发很有用。免费试用 2 个应用程序、1 个组织、100 MB 存储空间（可无限下载），或自行托管。
  * [WishKit](https://www.wishkit.io) - iOS 和 Web 应用程序的应用程序内功能请求和反馈板，用户可以在其中提交功能并对功能进行投票。无卡永久免费套餐：1 个项目、iOS 和 Web SDK、无限用户、显示前 5 个功能请求。

**[⬆️ 返回顶部](#目录)**

## 管理系统

  * [bitnami.com](https://bitnami.com/) - 在 IaaS 上部署预配置的应用程序。免费管理 1 个 AWS 微型实例
  * [Esper](https://esper.io) - 带有 DevOps 的 Android 设备 MDM 和 MAM。一百台设备免费，包含一个用户许可证和 25 MB 应用存储。
  * [jamf.com](https://www.jamf.com/) - iPad、iPhone 和 Mac 的设备管理，三台设备免费
  * [Miradore](https://miradore.com) - 设备管理服务。随时了解您的设备群状态，免费保护无限设备。免费套餐提供基本功能。
  * [ploi.io](https://ploi.io/) - 服务器管理工具，可轻松管理和部署您的服务器和站点。一台服务器免费。
  * [runcloud.io](https://runcloud.io/) - 主要专注于 PHP 项目的服务器管理。最多 1 台服务器免费。
  * [serveravatar.com](https://serveravatar.com) - 通过自动化配置管理和监控基于 PHP 的 Web 服务器。一台服务器免费。
  * [xcloud.host](https://xcloud.host) - 具有用户友好界面的服务器管理和部署平台。一台服务器提供免费套餐。

**[⬆️ 返回顶部](#目录)**

## 消息和流

  * [Ably](https://www.ably.com/) - 具有在线状态、持久性和保证交付的实时消息服务。免费套餐包括每月 300 万条消息、100 个峰值连接和 100 个峰值频道。
  * [cloudamqp.com](https://www.cloudamqp.com/) - RabbitMQ 即服务。Little Lemur 计划：每月最多 100 万条消息、最多 20 个并发连接、最多 100 个队列、最多 10,000 条排队消息、不同可用区中的多个节点
  * [courier.com](https://www.courier.com/) - 用于推送、应用内、电子邮件、聊天、短信和其他消息渠道的单一 API，具有模板管理和其他功能。免费套餐包括每月 10,000 条消息。
  * [EMQX Serverless](https://www.emqx.com/en/cloud/serverless-mqtt) - 可在几秒钟内获得的可扩展且安全的无服务器 MQTT 代理。每月 100 万会话分钟永久免费（无需信用卡）。
  * [Engage](https://engage.so/) - 面向 SaaS 的一体化客户参与和自动化工具（电子邮件、推送、短信、产品导览、横幅等）。每月最多 1,000 个活跃用户免费。
  * [GravEx Chat](https://chat.gravex.app/en/) - 适用于任何客户端的免费聊天 sdk，例如 Web、Android、iOS 或其他客户端。创建 API 密钥并使用 [llms.txt](https://chat.gravex.app/en/llms.txt) 将其交给您自己的代理（Claude、Codex...），然后您就可以将您的信使发送到您的服务。就是这么简单。
  * [HiveMQ](https://www.hivemq.com/mqtt-cloud-broker/) - 将您的 MQTT 设备连接到云原生物联网消息代理。最多 100 台设备免费连接（无需信用卡），永久有效。
  * [httpSMS](https://httpsms.com) - 使用您的 Android 手机作为 SMS 网关发送和接收短信。每月最多发送和接收 200 条消息免费。
  * [knock.app](https://knock.app) - 面向开发者的通知基础设施。通过一次 API 调用发送到多个渠道，如应用内、电子邮件、短信、Slack 和推送。免费套餐包括每月 10,000 条消息。
  * [notifysphere.net](https://notifysphere.net/) - 适用于 SaaS 的一体化客户参与和自动化工具（推送通知、whatsapp 消息、帮助台、跟踪器链接和事件跟踪）。每月最多 1,000 名活跃用户免费。
  * [Novu.co](https://novu.co) - 面向开发者的开源通知基础设施。用于在一个地方管理所有通信渠道的简单组件和 API：电子邮件、短信、直接、应用内和推送。免费套餐包括每月 30,000 条通知，保留 90 天。
  * [ntail.io](https://ntail.io/) - 无服务器 Apache Kafka 流服务。免费套餐包括 200 KiB/s 输入、400 KiB/s 输出、1 天保留和最多 10 个主题。无需刷卡，也没有时间限制。
  * [Pingram.io](https://www.pingram.io/) - 5 分钟内搭建通信基础设施。免费套餐包括：100 条短信和通话、3000 封电子邮件、推送、Slack、MS Teams、WhatsApp 等。
  * [Pocket Alert](https://pocketalert.app) - 向您的 iOS 和 Android 设备发送推送通知。通过 API 或 Webhooks 轻松集成，并完全控制您的警报。免费套餐：每天向 1 台设备和 1 个应用发送 50 条消息。
  * [pubnub.com](https://www.pubnub.com/) - Swift、Kotlin 和 React 消息传递，每月 100 万次事务。每次事务可能包含多条消息。
  * [pusher.com](https://pusher.com/) - 实时消息服务。最多 100 个同时连接和每天 200,000 条消息免费
  * [scaledrone.com](https://www.scaledrone.com/) - 实时消息服务。最多 20 个同时连接和每天 100,000 个事件免费
  * [SMSGate](https://sms-gate.app) - 适用于 Android™ 的 SMS 网关，可通过云路由通过您的设备发送和接收 SMS 消息。完全免费的云服务（对于每日超过 10,000 条消息的使用，建议发送通知以维持所有用户的质量）。
  * [SuprSend](https://www.suprsend.com/) - SuprSend 是一个通知基础设施，通过 API 优先的方法简化您的产品通知。使用单个通知 API 在多个渠道上创建和交付事务性、定时和参与度通知。在免费套餐中，您每月可获得 10,000 条通知，包括不同的工作流节点，如摘要、批量、多渠道、偏好、租户、广播等。
  * [synadia.com](https://synadia.com/ngs) - [NATS.io](https://nats.io) 即服务。全球、AWS、GCP 和 Azure。永久免费，4k 消息大小、50 个活跃连接和每月 5GB 数据。
  * [textbee.dev](https://textbee.dev) - 开源Android短信网关。使用 REST API 和 Webhooks 通过您自己的 Android 设备发送和接收短信。每月最多可免费发送和接收 300 条消息。
  * [webpushr](https://www.webpushr.com/) - Web 推送通知 - 最多 10k 订阅者免费，无限推送通知，浏览器内消息传递
  * [vask](https://vask.dev) - 实时消息服务，与 Pusher 兼容。开发者层仅用于本地开发，免费提供 100 个并发连接、每月 1,000,000 次广播、无限客户端事件、32kb 消息大小。

**[⬆️ 返回顶部](#目录)**

## 日志管理

  * [bugfender.com](https://bugfender.com/) - 每天最多 10 万行日志免费，保留 24 小时
  * [log.dog](https://log.dog/) - LogDog 是一个带有 Web 界面的远程调试/日志 SDK（iOS 和 Android）。实时捕获所有日志、请求和事件，并允许拦截它们。每月最多 100MB 日志免费
  * [logflare.app](https://logflare.app/) - 每个应用每月最多 12,960,000 条条目免费，保留 3 天
  * [Better Stack Logs](https://betterstack.com/log-management) - 基于ClickHouse的SQL兼容日志管理。免费套餐包括保留三天的 3 GB 日志。
  * [logzab.com](https://logzab.com/) - 审计跟踪管理系统。每月 1,000 条用户活动日志免费，保留 1 个月，最多 5 个项目。
  * [ManageEngine Log360 Cloud](https://www.manageengine.com/cloud-siem/) - 由 Manage Engine 提供支持的日志管理服务。免费套餐提供 50 GB 存储，15 天存储保留期和 7 天搜索。
  * [openobserve.ai](https://openobserve.ai/) - 每月 200 GB 摄取免费，保留 15 天
  * [Smart Grow Logs](https://logs.smart-grow.app/) - 集中式日志管理平台，具有端到端加密、实时警报和多平台 SDK。免费套餐包括每天最多 3,000 条日志。

**[⬆️ 返回顶部](#目录)**

## 翻译管理

  * [AutoLocalise.com](https://www.autolocalise.com/) - 无需管理翻译文件即可即时本地化。每月最多 10,000 个字符免费，无限语言。
  * [crowdin.com](https://crowdin.com/) - 开源项目可享受无限项目、无限字符串和协作者
  * [Free PO editor](https://pofile.net/free-po-editor) - 所有人免费
  * [Lingo.dev](https://lingo.dev) - 开源 AI 驱动的 CLI，用于 Web 和移动本地化。使用您自己的 LLM，或通过 Lingo.dev 管理的本地化引擎每月使用 10,000 个免费单词。
  * [lingohub.com](https://lingohub.com/) - 最多 3 个用户免费，开源项目永久免费
  * [Localhero.ai](https://localhero.ai) - 每个 Pull Request 上自动进行符合品牌的翻译，带有术语表和翻译记忆库。1 个项目免费，每月 250 个翻译积分（约 4,000 个单词）。
  * [localazy.com](https://localazy.com) - 1000 个源语言字符串免费，无限语言，无限贡献者，初创公司和开源优惠
  * [Localit](https://localit.io) - 快速、友好的开发者本地化平台，具有无缝免费的 GitHub/GitLab 集成、AI 辅助和手动翻译，以及慷慨的免费套餐（包括 2 个用户、500 个密钥和无限项目）。
  * [localizely.com](https://localizely.com/) - 开源项目免费
  * [Loco](https://localise.biz/) - 最多 2000 个翻译免费，无限翻译员，每个项目十种语言，每个项目 1000 个可翻译资源
  * [POEditor](https://poeditor.com/) - 最多 1000 个字符串免费
  * [SimpleLocalize](https://simplelocalize.io/) - 最多 100 个翻译密钥免费，无限字符串，无限语言，初创公司优惠
  * [Texterify](https://texterify.com/) - 单个用户免费
  * [Tolgee](https://tolgee.io) - 免费 SaaS 产品，翻译有限，永久免费的自托管版本
  * [transifex.com](https://www.transifex.com/) - 开源项目免费

**[⬆️ 返回顶部](#目录)**

## 监控

  * [12happy](https://www.12hpy.com/) - 通过产品状态页面进行免费正常运行时间服务监控。适用于 iOS 和 Android 的应用程序，通过 Slack、Telegram 和电子邮件进行通知。各个地点。免费套餐包括每 5 分钟检查 50 个显示器。
  * [Uptimeify](https://uptimeify.io/status-pages) - 永久免费状态页面，包括自定义域、订阅者（邮件、slack、团队、webhook 和 rss）以及事后维护。完全托管在欧盟内部。
  * [Pingzen](https://pingzen.dev) - 免费正常运行时间和 API 监控，最多 55 个监视器、1 分钟检查间隔和即时警报。
  * [Pingzo](https://www.pingzoapp.com) - 免费套餐提供 1 个正常运行时间/API 监视器，具有 15 分钟检查间隔和即时电子邮件警报。
  * [Accesserty Pulse](https://accesserty.com/en/pulse) - Accesserty Pulse 监控实时网站上的交互信号和可检测的可访问性风险。适合所有人的免费套餐和 14 天专业版试用。
  * [AlertKick](https://www.alertkick.com) - 一款产品中的服务器安全（适用于 Linux 的 eBPF 代理）、正常运行时间监控、待命警报/状态页面。免费套餐包括 10 个正常运行时间监视器和心跳、5 分钟检查间隔、7 天保留。
  * [assertible.com](https://assertible.com) - 自动化 API 测试和监控。团队和个人的免费套餐。
  * [Better Stack](https://betterstack.com/better-uptime) - 正常运行时间监控、事件管理、值班调度/警报和状态页面，集成在一个产品中。免费套餐包括十个监控器，3 分钟检查频率和状态页面。
  * [bleemeo.com](https://bleemeo.com) - 3 台服务器、5 个正常运行时间监控器、无限用户、无限仪表板、无限警报规则免费。
  * [checklyhq.com](https://checklyhq.com) - 为开发人员提供开源 E2E/综合监控和深度 API 监控。一名用户的免费套餐和 10k API 和网络/1.5k 浏览器检查运行。
  * [Checkmeup](https://checkmeup.net) - Cron、正常运行时间、SSL、域、端口和 DNS 监控以及状态页面。10台显示器免费，5分钟检查，无卡。
  * [Core Web Vitals History](https://punits.dev/core-web-vitals-historical/) - 查找 URL 或网站的 Core Web Vitals 历史记录。
  * [cronalive.com](https://cronalive.com) - cron 作业的心跳监控，加上 HTTP 正常运行时间和 TLS 过期检查，以及从调度程序创建检查的 Laravel 包。免费套餐，包含 10 次检查，HTTP 间隔从 5 分钟起，30 天的历史记录，50k pings/月。
  * [cronitor.io](https://cronitor.io/) - 针对 cron 作业、网站、API 等的性能洞察和正常运行时间监控。带有五个监控器的免费套餐。
  * [watchcron.com](https://watchcron.com) - 通过心跳 ping 和警报进行 Cron 作业监控。免费套餐包含最多 5 个显示器和电子邮件通知。
  * [datadoghq.com](https://www.datadoghq.com/) - 最多 5 个节点免费
  * [DeadBro](https://www.deadbro.com) - Rails APM 具有基于请求的定价：实时跟踪、慢速 SQL、N+1 检测和错误跟踪。每月 50k 请求、7 天保留、1 个应用程序、1 次正常运行时间检查和电子邮件提醒永久免费。无需信用卡。
  * [deadmanssnitch.com](https://deadmanssnitch.com/) - cron 作业监控。一个免费的 snitch（监控器），如果您推荐其他人注册，可以获得更多
  * [downtimemonkey.com](https://downtimemonkey.com/) - 60 个正常运行时间监控器，5 分钟间隔。电子邮件、Slack 警报。
  * [drumbeats.io](https://drumbeats.io/) - Cron、心跳和正常运行时间监控，带有事件管理和状态页面。最多 50 个监控器免费，1 分钟间隔和无限团队席位。
  * [economize.cloud](https://economize.cloud) - Economize 通过组织云资源来优化和报告云基础设施成本，帮助揭开其神秘面纱。每月在 Google Cloud Platform 上花费最多 5,000 美元免费。
  * [fivenines.io](https://fivenines.io/) - Linux 服务器监控，带有实时仪表板和警报 - 最多 5 台受监控服务器永久免费，间隔 60 秒。无需信用卡。
  * [FlareWarden](https://flarewarden.com) - 正常运行时间、内容、依赖项和 SSL 监控，具有多区域验证和状态页面。免费套餐包括 15 个监控器、5 分钟检查和 90 天历史记录。
  * [Gairė](https://gaire.lt/en) - 用于研究、价格变化、缺货/库存监控的网络变化监控。免费套餐每小时最多检查 10 页，通过短信、电子邮件、Webhook、Slack/Discord/Telegram 集成发出警报。无需卡。
  * [Grafana Cloud](https://grafana.com/products/cloud/) - Grafana Cloud 是一个可组合的可观测性平台，将指标和日志与 Grafana 集成。免费：3 个用户、10 个仪表板、100 个警报、Prometheus 和 Graphite 中的指标存储（10,000 个系列，14 天保留）、Loki 中的日志存储（50 GB 日志，14 天保留）
  * [healthchecks.io](https://healthchecks.io) - 监控您的 cron 作业和后台任务。最多 20 次检查免费。
  * [hypermonitors.com](https://hypermonitors.com) - 从三个不同位置（ZH - NYC - SG）监控您的基础设施，并在警报发出之前从第二个位置检查每次中断。5 个显示器和 5 分钟检查永久免费。
  * [incidenthub.cloud](https://incidenthub.cloud/) - 云和 SaaS 状态页面聚合器 - 20 个监控器和 2 个通知渠道（Slack 和 Discord）永久免费。
  * [inspector.dev](https://www.inspector.dev) - 不到一分钟即可获得完整的实时监控仪表板，提供永久免费套餐。
  * [instatus.com](https://instatus.com) - 10 秒内获得漂亮的状态页面。永久免费，无限订阅者和无限团队。
  * [isitdownstatus.com](https://isitdownstatus.com) – 免费公共 JSON API，返回 500 多种流行服务（GitHub、Stripe、AWS 等）的实时状态。无需身份验证，启用 CORS。
  * [LastPing](https://lastping.dev) - AI 代理、cron 作业和 CI 的死人开关。对于拥有无限显示器和目的地的个人免费。让人工智能代理对包括他们自己在内的一切事物进行监控。
  * [linkok.com](https://linkok.com) - 在线断链检查器，最多 100 页的小型网站免费，开源项目完全免费。
  * [loader.io](https://loader.io/) - 有局限性的免费负载测试工具
  * [LogFunnel](https://logfunnel.com) - 应用程序和后台作业的事件跟踪和警报。免费套餐：每月 3,000 个事件、7 天的历史记录、1 个警报通道（Slack、Discord、Telegram 或 webhook）、超过 7 天的漏斗。
  * [MarionetteOps.com](https://www.marionetteops.com/) - 服务器监控、公共状态页面和服务正常运行时间监控。
  * [Middleware.io](https://middleware.io/) - Middleware 可观测性平台提供对您的应用和技术栈的完全可见性，因此您可以大规模监控和诊断问题。他们为开发者社区提供永久免费套餐，允许最多 100 万条日志事件的日志监控、最多 2 台主机的基础设施监控和 APM。
  * [Monitorable](https://monitorable.io) - Linux 服务器运行状况监控（裸机、虚拟机、LXC）：主机和 Docker 指标、systemd 服务和 SMART 磁盘运行状况，带有警报、OpenTelemetry Collector 代理。3台服务器免费，无需刷卡。
  * [MonitorMonk](https://monitormonk.com) - 极简主义正常运行时间监控，带有漂亮的状态页面。永久免费套餐提供 HTTPS、关键词、SSL 和响应时间监控，适用于 10 个网站或 API 端点，并提供 2 个仪表板/状态页面。
  * [netdata.cloud](https://www.netdata.cloud/) - Netdata 是一个收集实时指标的开源工具。它是一个不断发展的产品，也可以在 GitHub 上找到！
  * [newrelic.com](https://www.newrelic.com) - New Relic 可观测性平台，旨在帮助工程师创建更完美的软件。从单体应用到无服务器，您可以检测所有内容，然后分析、排除故障并优化您的整个软件栈。免费套餐提供每月 100GB 的免费数据提取、一个免费的完全访问用户和无限的免费主要用户。
  * [OnlineOrNot.com](https://onlineornot.com/) - OnlineOrNot 提供网站和 API 的正常运行时间监控，以及 cron 作业和计划任务的监控。还提供状态页面。前五次检查（3 分钟间隔）免费。免费套餐通过 Slack、Discord 和电子邮件发送警报。
  * [OntarioNet.ca CN Test](https://cntest.ontarionet.ca) - 检查网站是否被中国防火墙屏蔽。它通过比较中国服务器与美国服务器检测到的 DNS 结果和 ASN 信息来识别 DNS 污染。
  * [OpenUptime](https://openuptime.app) - 托管正常运行时间监控和状态页面。免费套餐包括 3 个活动监视器，检查间隔为 5 分钟，每月 26,000 次检查和 100 封电子邮件，以及 30 天的检查历史记录。
  * [pagecrawl.io](https://pagecrawl.io/) - 监控网站变化，最多 6 个监控器免费，每日检查。
  * [pagertree.com](https://pagertree.com/) - 用于警报和值班管理的简单界面。最多 5 个用户免费。
  * [phare.io](https://phare.io/) - 免费运行时间监控最多 100,000 个事件、无限项目和无限状态页面。
  * [pingbreak.com](https://pingbreak.com/) - 现代正常运行时间监控服务。检查无限 URL，并通过 Discord、Slack 或电子邮件获取停机通知。
  * [Pingmeter.com](https://pingmeter.com/) - 5 个正常运行时间监控器，10 分钟间隔。监控 SSH、HTTP、HTTPS 和任何自定义 TCP 端口。
  * [pingpong.one](https://pingpong.one/) - 带有监控功能的高级状态页面平台。免费套餐包括一个带有 SSL 子域名的公共可定制状态页面。专业版计划免费提供给开源项目和非营利组织。
  * [PingWise](https://pingwise.com/) - 基于 Quorum 的正常运行时间监控，使用 6 个不同大陆的 15 个探测器。定价基于信用，每月提供 650,000 次免费检查（即 5 分钟检查 75 次免费监控）。没有信用卡，无限用户。
  * [Prismix](https://prismix.dev) - 免费 REST API（GET /api/v1/statuses），返回 75+ AI 服务的实时运行状态，包括 OpenAI、Anthropic、Gemini、Mistral 等。无需身份验证。[提供免费套餐，专业版每月 10 美元]
  * [Pulsetic](https://pulsetic.com) - 10 个监控器、6 个月的正常运行时间/日志历史记录、无限状态页面和自定义域名！无限时间和无限电子邮件警报免费。您不需要信用卡。
  * [RealUptime](https://realuptime.io) - 每 3 分钟检查 4 个区域的正常运行时间，拥有 100 个订阅者的公共状态页面，以及 API、CLI、Terraform 和 MCP 访问权限。免费10台显示器，允许商业用途，无需刷卡。
  * [Relvato](https://www.relvato.com) - 持续网站监控 - 每次代码更新后，Revato 都会重新检查您的所有网站生命体征（性能、关键用户旅程、视觉设计、安全性、搜索引擎优化、法律合规性、可访问性等）。一个站点免费，无需卡。MCP 也可用。
  * [robusta.dev](https://home.robusta.dev/) - 基于 Prometheus 的强大 Kubernetes 监控。自带 Prometheus 或安装一体化捆绑包。免费套餐包括最多 20 个 Kubernetes 节点。通过 Slack、Microsoft Teams、Discord 等发送警报。与 PagerDuty、OpsGenie、VictorOps、DataDog 和许多其他工具集成。
  * [Runframe](https://runframe.io/) - 值班警报、事件管理和公共/私有状态页面。免费套餐包括最多 5 个用户、1 个团队、1 个值班表、基本状态页面、事件生命周期和 Slack 原生事件响应。
  * [SearchVitals](https://searchvitals.com) - 实时核心 Web Vitals (INP/LCP/CLS) 诊断、正常运行时间监控和爬虫访问测试。免费套餐包括 5 次正常运行时间检查（间隔 10 分钟）和免费的在线审核工具。
  * [Servervana](https://servervana.com) - 高级正常运行时间监控，支持大型项目和团队。提供 HTTP 监控、基于浏览器的监控、DNS 监控、域名监控、状态页面等。免费套餐包括 10 个 HTTP 监控器、1 个 DNS 监控器和一个状态页面。
  * [Simple Observability](https://simpleobservability.com) - 统一平台中的强大服务器监控，用于指标和日志，没有设置复杂性。一台服务器免费。
  * [sitesure.net](https://sitesure.net) - 网站和 cron 监控 - 2 个监控器免费
  * [skylight.io](https://www.skylight.io/) - 前 100,000 个请求免费（仅限 Rails）
  * [statuscake.com](https://www.statuscake.com/) - 网站监控，无限测试免费，有限制
  * [statusgator.com](https://statusgator.com/) - 状态页面监控，3 个监控器免费
  * [superlog.sh](https://superlog.sh/) - 具有 AI 代理事件调查功能的开源 OpenTelemetry 可观测性（跟踪、日志和指标）。免费套餐包括每月 100 万个跨度、500 万条日志和 1000 万个指标点，保留期为 30 天，无需信用卡。完全开源且可自行托管。
  * [SweetUptime](https://dicloud.net/sweetuptime-server-uptime-monitoring/) - 服务器监控、正常运行时间监控、DNS 和域名监控。免费监控 10 台服务器、10 个正常运行时间和 10 个域名。
  * [syagent.com](https://syagent.com/) - 非商业免费服务器监控服务，警报和指标。
  * [The Network Tools](https://thenetworktools.com) - 自动域和网络基础设施监控：使用公共 API 和 MCP 服务器进行预定的 DNS 运行状况、SSL 证书到期以及电子邮件安全 (SPF/DKIM/DMARC) 检查。免费套餐包括 3 个受监控的域、Webhook 和 100 个请求/分钟的 API。
  * [TrustComponent Monitoring](https://www.trustcomponent.com/en/products/monitoring)提供 10 个免费监视器，每五分钟检查一次 HTTP、ping 或 TCP，以及一个托管状态页面。
  * [UptimeObserver.com](https://uptimeobserver.com) - 获取 20 个正常运行时间监控器，5 分钟间隔和可自定义的状态页面 - 即使是商业用途。享受通过电子邮件和 Telegram 发送的无限实时通知。无需信用卡即可开始。
  * [uptimetoolbox.com](https://uptimetoolbox.com/) - 五个网站免费监控，3 分钟间隔，公共状态页面。
  * [Wachete](https://www.wachete.com) - 监控五个页面，每 24 小时检查一次。
  * [Watchgoose](https://watchgoose.com) - Cron 作业和心跳监控以及计划任务、备份和后台作业的状态页面，可用的 MCP 服务器。免费套餐：10 次检查、200 个 ping 日志条目、电子邮件/聊天/Webhook 警报，无需信用卡。针对合格操作系统项目的开源支持计划。
  * [Xitoring.com](https://xitoring.com/) - 正常运行时间监控：20 个免费，Linux 和 Windows Server 监控：5 个免费，状态页面：1 个免费 - 移动应用、多个通知渠道等等！
  * [UptimeRobot](https://uptimerobot.com/) - 业余爱好项目的免费正常运行时间监控。包括 50 个监视器，检查间隔为 5 分钟，支持 HTTP、ping、端口和关键字监控。
  * [Pingaroo](https://pingaroo.dev/) - 1 个网站、2 个 URL、每 15 分钟一次的正常运行时间检查、SSL/DNS/域检查、电子邮件警报、无需信用卡。
  * [ViewMend](https://viewmend.com/) - 网站更改监控：按计划检查您的页面，并显示文本、布局和 SEO 字段中的更改，前后并排。免费套餐：1 个站点，每天检查 3 个页面，1 个页面的正常运行时间监控，90 天的历史记录，无需信用卡。

**[⬆️ 返回顶部](#目录)**

## 崩溃和异常处理

  * [Axiom](https://axiom.co/) - 存储最多 0.5 TB 的日志，保留 30 天。包括与 Vercel 等平台的集成，以及带有电子邮件/Discord 通知的高级数据查询。
  * [Bugsink](https://www.bugsink.com/) - 使用 Sentry SDK 进行错误跟踪。为一名用户提供免费托管计划，每月最多可处理 15,000 个传入错误。也可以免费自行托管。
  * [bugsnag.com](https://www.bugsnag.com/) - 初始试用期后，最多 2,000 个错误/月免费
  * [CatchJS.com](https://catchjs.com/) - 带有截图和点击轨迹的 JavaScript 错误跟踪。开源项目免费。
  * [elmah.io](https://elmah.io/) - 面向 Web 开发者的错误日志记录和正常运行时间监控。开源项目免费提供小型企业订阅。
  * [Embrace](https://embrace.io/) - 移动应用监控。小团队免费，每年最多 100 万用户会话。
  * [Everframe](https://everframe.dev/) - Everframe 是一款错误跟踪、崩溃收集工具，具有 AI 分类、记者对话和看板功能，全部集成在一个平台上 - 适用于移动、网络、电视和 Roku 应用程序。免费套餐包括 1000 次每月活跃安装、无限的错误和崩溃报告、无限的应用程序和席位、每个 SDK 和 AI 分类每月 50 份报告。
  * [exceptionless](https://exceptionless.com) - 实时错误、功能、日志报告等。每月 3k 事件/1 个用户免费。开源且易于自托管，无限使用。
  * [GlitchTip](https://glitchtip.com/) - 简单的开源错误跟踪。与开源 Sentry SDK 兼容。每月 1000 个事件免费，或可以无限制自托管
  * [honeybadger.io](https://www.honeybadger.io) - 异常、正常运行时间和 cron 监控。小团队和开源项目免费（每月 12,000 个错误）。
  * [Jam](https://jam.dev) - 一键式开发者友好的错误报告。免费套餐，无限 jam。
  * [measure.sh](https://measure.sh/) - 移动应用程序监控，包括错误、性能跟踪和会话重播。每月 5 GB 免费数据。如果自托管则没有限制。
  * [memfault.com](https://memfault.com) - 云设备可观测性和调试平台。[Nordic](https://app.memfault.com/register-nordic)、[NXP](https://app.memfault.com/register-nxp) 和 [Laird](https://app.memfault.com/register-laird) 设备 100 台免费。
  * [RealUptime Errors](https://realuptime.io/errors) - 与 Sentry SDK 一起使用的错误跟踪。每月免费举办 10,000 个活动并保留 14 天；超过上限后，事件将被拒绝并计算在内，从不计费。
  * [rollbar.com](https://rollbar.com/) - 异常和错误监控，免费套餐包含 5,000 个错误/月、无限用户、30 天保留
  * [Semaphr](https://semaphr.com) - 适用于您移动应用的免费一体化终止开关。
  * [sentry.io](https://sentry.io/) - Sentry 实时跟踪应用异常，并有一个小型免费套餐。每月 5k 错误/1 个用户免费，如果自托管则无限制使用
  * [Vinktar](https://vinktar.com/) - 在一个工具中进行错误跟踪和产品分析，由您的编码代理通过 MCP 进行设置和查询。每月 100 万个事件和 50k 个错误免费，无需卡。

**[⬆️ 返回顶部](#目录)**

## 搜索

  * [algolia.com](https://www.algolia.com/) - 托管搜索解决方案，具有容错、相关性和 UI 库，可轻松创建搜索体验。免费的"Build"计划包括 100 万文档和每月 1 万次搜索。还免费提供 [开发者文档搜索](https://docsearch.algolia.com/)。
  * [bonsai.io](https://bonsai.io/) - 免费 1 GB 内存和 1 GB 存储
  * [searchly.com](https://www.searchly.com/) - 免费 2 个索引和 20 MB 存储空间

**[⬆️ 返回顶部](#目录)**

## 教育和职业发展

  * [BylineCV](https://bylinecv.com/) - 基于表格的简历和求职信生成器，可通过 ATS 过滤器并将所有版本组织到一处。核心简历构建、导出和存储永久免费，每日人工智能限制。
  * [Cisco Networking Academy](https://netacad.com/) - 提供网络安全、网络和 Python 等主题的免费认证课程。
  * [CloudCertPrep](https://cloudcertprep.io) - 免费、开源的 AWS 认证练习考试，包含 1,050+ 道 CLF-C02 题目。功能包括定时模拟考试、领域练习、间隔重复和进度跟踪。
  * [CodeTrain](https://codetrain.ai) - 人工智能编码导师教您自己的代码库，但从不为您编写代码。免费套餐：每月 10 节浏览器内课程，Python/JS 在客户端运行，无需卡片。
  * [DeepLearning.AI Short Courses](https://www.deeplearning.ai/short-courses/) - 来自行业领先专家的免费短期课程，让您在一小时或更短时间内亲身体验最新的生成式 AI 工具和技术。
  * [DevOpsLesson](https://devopslesson.com/) - 免费 DevOps 教程、备忘单、故障排除指南、路线图、面试准备和 DevOps 工具：Dockerfile Linter、K8S YAML 文件生成器、Regex Tester。
  * [DevNet Academy](https://devnet-academy.com/) - 针对 Cisco DevNet 专家 / CCIE 自动化认证的免费、自定进度培训。涵盖 Python Click 和 Flask-RESTx。
  * [Django-tutorial.dev](https://django-tutorial.dev) - 免费在线指南，学习 Django 作为他们的第一个框架 & 为用户撰写的文章提供免费的 dofollow 反向链接。
  * [edX](https://www.edx.org/) - 提供来自 250 所领先机构的 4,000 多门免费在线课程，包括哈佛大学和麻省理工学院，专攻计算机科学、工程和数据科学。
  * [Exercism](https://exercism.org) - 免费、开源的编程教育，涵盖 75 多种编程语言，有人工指导。非营利组织。
  * [Free Professional Resume Templates & Editor](https://www.overleaf.com/latex/templates/tagged/cv) - 免费平台，有很多经验丰富专业人士的简历模板，可随时克隆和完全编辑并下载，ATS 优化。
  * [FreeCodeCamp](https://www.freecodecamp.org/) - 开源平台，提供数据分析、信息安全、Web 开发等领域的免费课程和认证。
  * [Full Stack Open](https://fullstackopen.com/en/) - 关于现代 Web 开发的免费大学水平课程，涵盖 React、Node.js、GraphQL、TypeScript 等。完全在线，自定进度。
  * [Interactive CV](https://interactive-cv.com) - AI 驱动的简历生成器，支持实时编辑和 ATS 优化。免费套餐包括自动将简历转换为高级模板（哈佛、Europass）、PDF 导出、带有无限职位发布洞察的职位追踪器，以及带有聊天/语音功能的简历分享。
  * [Khan Academy](https://www.khanacademy.org/computing/computer-programming) - 免费在线指南，学习基础和高级 HTML/CSS、JavaScript 和 SQL。
  * [LabEx](https://labex.io) - 通过交互式实验室和真实项目培养 Linux、DevOps、网络安全、编程、数据科学等技能。
  * [MIT OpenCourseWare](https://ocw.mit.edu/) - MIT OpenCourseWare 是一个在线出版物，包含来自 2,500 多门 MIT 课程的材料，与全球学习者和教育工作者免费分享知识。YouTube 频道可在 [@mitocw](https://www.youtube.com/@mitocw/featured) 找到
  * [Ralue](https://ralue.app) - 集中式职业档案同步 LinkedIn、GitHub、Credly、WordPress 和 Jira，具有按职位简历分支、AI 职位匹配、文档编辑助手、求职信和基于文档引擎的 PDF/Word 导出器（无画布）。免费套餐包括 1 份无水印的活动简历、5 个模板和 AI 积分。
  * [Reactive Resume](https://rxresu.me) - 免费、开源的简历生成器，有数十个模板。可导出为 PDF、DOCX，还提供可公开分享的简历链接（可选加入）。
  * [Roadmap.sh](https://roadmap.sh) - 免费学习路线图，涵盖从区块链到 UX 设计的所有开发方面。
  * [SharpSkill](https://sharpskill.dev/) - 免费的技术面试准备平台，包括 20 种技术的备忘单、抽认卡、测试和代码审查练习，以及按技术和国家/地区划分的公共就业市场数据。
  * [TCM Academy Free Tier](https://tcm-sec.com/academy/tcm-academy-free-tier/) - 免费、完整的六级课程，为 IT 初学者提供超过 40 小时的培训。
  * [The Odin Project](https://www.theodinproject.com/) - 免费、开源平台，课程专注于 Web 开发的 JavaScript 和 Ruby。
  * [W3Schools](https://www.w3schools.com/) - 提供 Web 开发技术的免费教程，如 HTML、CSS、JavaScript 等。
  * [WebTerm Learn](https://learn.webterm.app) - 在浏览器中的模拟终端中学习 Linux 终端、Git 和 Vim。全部 129 节课都是免费的；每门课程的第一课无需考虑。

**[⬆️ 返回顶部](#目录)**

## 电子邮件

  * [Unitpost](https://www.unitpost.com/) - 人工智能优先的交易和营销电子邮件服务。免费套餐：每月 5,000 封电子邮件，每天 200 封电子邮件，10,000 个联系人，5 个域。无需信用卡。提供 SDK、MCP 和 REST API。
  * [10minutemail](https://10minutemail.com) - 免费的临时电子邮件，用于测试。
  * [AhaSend](https://ahasend.com) - 事务性电子邮件服务，每月 1000 封电子邮件免费，免费套餐中包含无限域名、团队成员、Webhook 和消息路由。
  * [AliasMail](https://aliasmail.space/) - 使用 HMAC-SHA256 签名的网络钩子和自定义别名句柄来保护隐私的电子邮件转发和别名服务。免费套餐包括永久电子邮件转发、自定义别名和 Webhook 集成，无需信用卡。
  * [addy.io](https://addy.io) - 开源匿名邮件转发，免费创建无限量的邮件别名
  * [anon.li Alias](https://anon.li/alias) - 开源、匿名电子邮件别名/转发解决方案，支持 PGP 加密、回复功能，免费套餐包含 10 个随机和 1 个别名，提供开发者 API 和 CLI。
  * [Antideo](https://www.antideo.com) - 免费套餐中每小时 10 次 API 请求，用于电子邮件验证、IP 和电话号码验证。无需信用卡。
  * [Anypost](https://anypost.com) - 交易和广播电子邮件 API。每月 3,000 封电子邮件免费，然后每 1000 封低至 8 美分
  * [Atomic Mail](https://atomicmail.ai) - 为人工智能代理构建的电子邮件，完全免费。通过开放 JMAP 标准 (RFC 8620/8621) 进行编程收件箱创建、自定义域和完整发送/接收；托管 MCP 服务器可用。真正的邮箱服务，而不是一次性/临时电子邮件。
  * [automasend](https://automasend.com) - 自定义域电子邮件转发至 Gmail、Outlook、Slack、Discord、Telegram、Microsoft Teams 和 HMAC-SHA256 webhook。免费套餐包括 2 个自定义域、无限制的别名、每月 1,000 封转发电子邮件和 2 路屏蔽回复代理。
  * [Brevo](https://www.brevo.com/) - 每月 9,000 封电子邮件，每天 300 封免费
  * [Alias Email](https://alias.email) - 免费 10 个 Bump 电子邮件地址、1 个自定义域名
  * [Burnermail](https://burnermail.io/) - 免费 5 个一次性电子邮件地址，1 个邮箱，7 天邮箱历史
  * [Buttondown](https://buttondown.com/) - 时事通讯服务。最多 100 名订阅者免费
  * [Canny Pigeons](https://cannypigeons.com/) - DMARC 监控平台，具有 DNS 漂移警报、IP 威胁情报和无限用户。第一个域名是免费的 - 无需信用卡。
  * [Conduit](https://conduit.email/) - 将传入的电子邮件转换为 Webhook，从电子邮件触发您的 API。该服务完全免费。
  * [Contact.do](https://contact.do/) - 链接中的联系表单（联系表单的 bitly）
  * [debugmail.io](https://debugmail.io/) - 易于使用的开发者测试邮件服务器
  * [disban.io](https://disban.io/) - 保护用户注册免受一次性电子邮件的影响，或者仅根据一次性服务验证电子邮件。每月免费 2000 个支票积分，无需信用卡。
  * [dkimvalidator.com](https://dkimvalidator.com/) - 测试电子邮件的 DNS/SPF/DKIM/DMARC 设置是否正确，roundsphere.com 提供的免费服务
  * [DMARCmetric](https://dmarcmetric.com/) - DMARC 报告监控，具有指定的发送源、SPF/DKIM 对齐和简单的英语摘要。1 个域名免费：每月 10,000 条消息、30 天历史记录、电子邮件提醒、无需信用卡。
  * [DNSExit](https://dnsexit.com/) - 您域名下的最多 2 个电子邮件地址免费，100MB 存储空间。支持 IMAP、POP3、SMTP、SPF/DKIM。
  * [DomainCanary](https://domaincanary.com) - DMARC 强制服务，保护您的域免遭电子邮件欺骗。第一个域名是免费的，提供 90 天的报告详细信息以及您自己发布的分步政策。
  * [eForward](https://eforward.com) - 自定义域的电子邮件转发。免费套餐包括 1 个域名、1 个邮箱、10 个别名（包罗万象的别名也算在内）、包罗万象以及从您的别名回复/发送（每天最多 5 个新收件人）。无需信用卡。
  * [Email Spam Tester](https://email-spam-tester.com/) - 测试电子邮件的技术部分、内容、链接权限和总体得分。还可以测试您的电子邮件将到达的位置：收件箱、垃圾邮件或促销邮件。对 Gmail、GMX、Yahoo、AOL 和其他电子邮件提供商进行收件箱测试。免费使用，无需银行卡或注册。也可通过 API 和 MCP 工作。
  * [EmailGuard](https://emailguard.lazrek.com/) - 通过简单的 API 阻止一次性电子邮件、捕获拼写错误并验证 MX 记录。每月 100 个免费请求。
  * [EmailJS](https://www.emailjs.com/) - 这不是一整个电子邮件服务器；这只是一个电子邮件客户端，您可以用它直接从客户端发送电子邮件而不暴露您的凭据，免费套餐有 200 个每月请求、2 个电子邮件模板、请求最大 50Kb、有限的联系人历史记录。
  * [EmailLabs.io](https://emaillabs.io/en) - 每月最多 9,000 封电子邮件免费，每天最多 300 封电子邮件。
  * [EmailQo Email Infrastructure Grader](https://emailqo.com/email-grader) - 免费的电子邮件基础设施评分工具，检查 SPF、DKIM、DMARC 和邮件服务器配置。对任何域名进行百分制评分。无需注册。
  * [EmailOctopus](https://emailoctopus.com) - 最多 2,500 个订阅者和每月 10,000 封电子邮件免费
  * [Emailvalidation.io](https://emailvalidation.io) - 每月 100 次免费电子邮件验证
  * [Emitlo](https://emitlo.com) - 每月 12,000 封电子邮件免费，电子邮件 API 和 SMTP，支持 SPF/DKIM/DMARC，无需信用卡。
  * [EtherealMail](https://ethereal.email) - Ethereal 是一个假的 SMTP 服务，主要针对 Nodemailer 和 EmailEngine 用户（但不限于）。这是一个完全免费的反事务性电子邮件服务，消息永远不会被送达。
  * [FlatInbox](https://flatinbox.com) - 您自己的域上的免费商业电子邮件：每月发送 500 封电子邮件，收到 5,000 封电子邮件，10 GB 存储空间，无限的团队成员、地址和域。无需信用卡。
  * [forwardemail.net](https://forwardemail.net) - 自定义域名的免费电子邮件转发。使用您的域名创建和转发无限数量的电子邮件地址（**注意**：如果您使用 .casa、.cf、.click、.email、.fit、.ga、.gdn、.gq、.lat、.loan、.london、.men、.ml、.pl、.rest、.ru、.tk、.top、.work 顶级域名，则必须付费，原因是垃圾邮件）
  * [FrostyVerify](https://frostyverify.com) - 电子邮件验证，可通过网络应用程序、REST API 和 MCP 服务器使用 + 每月 1,000 次免费电子邮件验证，无卡
  * [Groundmail](https://groundmail.dev) - 事务性电子邮件 API 和 SMTP 中继。每月 3,000 封电子邮件免费（100 封/天），三个域，三个代理邮箱，包括入站电子邮件。
  * [Imitate Email](https://imitate.email) - 沙盒电子邮件服务器，用于在构建/QA 和 ci/cd 中测试电子邮件功能。免费账户每天永久获得 15 封电子邮件。
  * [ImprovMX](https://improvmx.com) - 免费电子邮件转发。
  * [Inboxes App](https://inboxesapp.com) - 每天最多创建 3 个临时电子邮件，然后在方便的 Chrome 扩展中删除它们。非常适合测试注册流程。
  * [inboxkitten.com](https://inboxkitten.com/) - 免费的临时/一次性电子邮件收件箱，最多 3 天电子邮件自动删除。开源且可自托管。
  * [Is It Disposable](https://isitdisposable.com/) - 检测并阻止一次性电子邮件地址。每月 250 次查询的免费套餐，无需银行卡。
  * [KaiMail](https://kaimail.net) - 具有 ARC/DKIM 签名的自定义域名电子邮件转发。免费套餐包括 1 个域名、1 个邮箱、每月 300 封电子邮件和最多 1MB 消息大小。还提供电子邮件接收 Webhook。为开源项目提供特殊计划。
  * [mail-tester.com](https://www.mail-tester.com) - 测试电子邮件的 DNS/SPF/DKIM/DMARC 设置是否正确，每月 20 次免费。
  * [Mailpassed DMARC monitoring](https://mailpassed.com/monitor) - 用简单的英语解释 DMARC 报告的仪表板。一个域名永久免费，可查看 30 天和 13 个月的报告历史记录，无需信用卡
  * [Maileroo](https://maileroo.com) - 面向开发者的 SMTP 中继和电子邮件 API。每月 5,000 封电子邮件，无限域名，免费电子邮件验证、黑名单监控、邮件测试等。
  * [mailcatcher.me](https://mailcatcher.me/) - 捕获邮件并通过 Web 界面提供。
  * [mailchannels.com](https://www.mailchannels.com) - 带有 REST API 和 SMTP 集成的电子邮件 API，每月最多 3,000 封电子邮件免费。
  * [UserCheck](https://www.usercheck.com) - 阻止用户使用临时电子邮件地址注册，每小时 120 个请求（每月约 86,400 个）
  * [Maildroppa](https://maildroppa.com) - 最多 100 个订阅者和无限电子邮件以及自动化免费。
  * [MailerLite.com](https://www.mailerlite.com) - 每月 1,000 个订阅者，每月 12,000 封电子邮件免费
  * [MailerSend.com](https://www.mailersend.com) - 电子邮件 API、SMTP、每月 500 封电子邮件免费用于交易电子邮件、每天 100 个 API 请求
  * [mailinator.com](https://www.mailinator.com/) - 免费的公共电子邮件系统，您可以使用任何您想要的收件箱
  * [Mailjet](https://www.mailjet.com/) - 每月 6,000 封电子邮件免费（每日发送限制 200 封）
  * [Mailkube](https://mailkube.com/) - 为开发人员提供的电子邮件基础设施，每月免费 4,000 封电子邮件，包含无限域名
  * [mailsac.com](https://mailsac.com) - 用于临时电子邮件测试的免费 API、免费公共电子邮件托管、出站捕获、电子邮件转 Slack/websocket/webhook（每月 1,500 次 API 限制）
  * [Mailtrap.io](https://mailtrap.io/) - 电子邮件 API 和 SMTP，每月免费发送 4,000 封电子邮件，每天仅限 150 封电子邮件。电子邮件营销包括每月 500 个联系人和 1,500 封电子邮件。电子邮件沙箱包括每月 50 封测试电子邮件、1 个沙箱和最多 10 封存储电子邮件。
  * [Mutant Mail](https://www.mutantmail.com/) - 免费 10 个电子邮件 ID、1 个域名、1 个邮箱。所有电子邮件 ID 共用一个邮箱。
  * [mxRaven](https://mxraven.com/) - 可编程入站电子邮件基础设施，具有 Webhook、转发和自动回复路由，以及持久的基于拉取的事件流，用于在没有公共端点的情况下使用邮件。免费套餐包括每月 1,000 个出站任务和 1,000 个入站任务、1 个工作区和 1 个域。
  * [OneSignal](https://onesignal.com/) - 每月 10,000 封电子邮件，无需信用卡。
  * [Orbisearch](https://orbisearch.com) - 免费批量电子邮件验证器，每天 100 次验证，无需注册。
  * [Parsio.io](https://parsio.io) - 免费电子邮件解析器（转发电子邮件，提取数据，发送到您的服务器）
  * [Pharos](https://pharos.email) - 为开发人员提供事务性电子邮件 API 和 SMTP 中继服务。每月 3,000 封电子邮件免费。
  * [Plunk](https://useplunk.com) - 每月 3K 封电子邮件免费
  * [Postmark](https://postmarkapp.com/) - 每月 100 封电子邮件免费，无限 DMARC 每周摘要。
  * [Proton Mail](https://proton.me/mail) - 免费的安全电子邮件账户服务提供商，内置端到端加密。免费 1GB 存储。
  * [Reloop](https://reloop.sh) - 供开发人员使用的交易电子邮件 API 和 SMTP。免费套餐：每月 3,000 封电子邮件，每天 200 封电子邮件，一个自定义域和一个代理收件箱。
  * [Resend](https://resend.com) - 供开发人员使用的交易电子邮件 API。每月 3,000 封电子邮件，每天免费 100 封电子邮件，三个自定义域。
  * [SendBridge Mail Tester](https://sendbridge.com/mail-tester) — 无需注册的免费电子邮件送达率测试。生成唯一的收件箱地址，然后分析 SPF、DKIM、DMARC、Rspamd 垃圾邮件分数、23+ 个 RBL 黑名单、反向 DNS 和内容质量。无限测试，几秒钟出结果，可分享的报告页面。
  * [Sender](https://www.sender.net) - 每月最多 15,000 封电子邮件，最多 2,500 个订阅者
  * [Sendpulse](https://sendpulse.com) - 每月 500 名订阅者，每月免费 15,000 封电子邮件
  * [SendRaven](https://sendraven.ai) - SendRaven 为事务性电子邮件和代理驱动的对话（包括入站回复和线程）提供电子邮件 API。免费套餐包括每月 3,000 封出站电子邮件、无限联系人和入站回复，需要使用银行卡。
  * [SendStreak](https://www.sendstreak.com/) - 电子邮件框架即服务，将模板、自动化、历史记录等添加到您自己的 SMTP 服务器（例如 AWS、Maileroo、Gmail）。每天最多免费发送 100 封电子邮件，没有时间限制。
  * [SimpleLogin](https://simplelogin.io/) - 开源、可自托管的电子邮件别名/转发解决方案。免费 10 个别名、无限带宽、无限回复/发送。教育人员（学生、研究人员等）免费。
  * [SMTPfast](https://smtpfa.st/) - SMTPfast 是一款面向开发人员的简单电子邮件 API，提供免费套餐，其中包括每月 3,000 封电子邮件、1 个域名和 1,000 个联系人，无需信用卡。
  * [Substack](https://substack.com) - 无限制的免费新闻通讯服务。当您收费时就开始付款。
  * [Suped](https://www.suped.com/) - 用户友好的 DMARC 监控平台。免费套餐涵盖一个域，每月最多可发送 1,000 封电子邮件。
  * [Sweego](https://www.sweego.io/) - 面向开发人员的欧洲交易电子邮件 API。每天 100 封电子邮件免费。
  * [temp-mail.io](https://temp-mail.io) - 免费的一次性临时电子邮件服务，可同时转发多封电子邮件
  * [Temp-Mail.org](https://temp-mail.org/en/) - 临时/一次性邮件生成器使用各种域。每次重新加载页面时，电子邮件地址都会刷新。它是完全免费的，不包括其服务的任何定价。
  * [TempMailDetector.com](https://tempmaildetector.com/) - 每月免费验证多达 200 封电子邮件，并查看电子邮件是否是临时的。
  * [turboSMTP](https://serversmtp.com) - SMTP中继服务，每天免费200封电子邮件或每月6000封电子邮件，永久免费，没有时间限制，没有过期时间。Web API、SPF/DKIM 身份验证、抑制管理、1 个发送域、2 个 API 密钥、2FA、票证和聊天支持、GDPR 合规。
  * [Tuta](https://tuta.com/) - 免费的安全电子邮件账户服务提供商，内置端到端加密，无广告，无跟踪。免费 1GB 存储空间、一本日历（Tuta 也有[付费套餐](https://tuta.com/pricing)。）。Tuta 也是部分[开源](https://github.com/tutao/tutanota)，因此您可以自行托管。
  * [VaelMail](https://vaelmail.com) - 隐私第一的网络邮件，具有确定性的 16 位账户密钥和零电话验证。免费套餐包括 50 MB 仅供接收的邮箱存储、无限制的子寻址以及永久 @vael.pw 别名，无需信用卡。
  * [Verifalia](https://verifalia.com/email-verification-api) - 实时电子邮件验证 API，具有邮箱确认和一次性电子邮件地址检测器；每天 25 次免费电子邮件验证。
  * [VerificarEmails](https://www.verificaremails.com/en/) - 电子邮件验证服务，您可以使用人工智能服务中的表单、API 或 MCP 按表单批量验证每个电子邮件地址。免费，无需注册。
  * [verimail.io](https://verimail.io/) - 批量和API电子邮件验证服务。每月 100 次免费验证
  * [Waitlio](https://waitlio.com/) - 用于产品发布的等候名单管理软件。创建品牌等候名单页面，收集和验证电子邮件订阅者，使用标签和分析管理注册。免费套餐包括 100 个订阅者/月、1 个候补名单和 API 访问权限。
  * [Wraps](https://wraps.dev) - 电子邮件基础设施部署到您自己的 AWS 账户 (SES)，并带有仪表板。直接向 AWS 支付发送费用。免费套餐涵盖 1 个 AWS 账户、无限的域和联系人。
  * [ZeroSMTP](https://github.com/msgwing/ZeroSMTP) - msgwing.com 域上的免费 SMTP 中继，每天最多 200 封电子邮件，无付费等级。仅从共享@msgwing.com 地址发送（无自定义域）。15 种语言的可立即运行的代码示例以及 Windows Server/Linux/网络打印机设置指南。

**[⬆️ 返回顶部](#目录)**

## 功能开关管理平台

  * [Abby](https://www.tryabby.com) - 开源功能标志与 A/B 测试。配置即代码 & 全类型化的 TypeScript SDK。与 Next.js 和 React 等框架深度集成。慷慨的免费套餐级和便宜的扩展选项。
  * [ConfigCat](https://configcat.com) - ConfigCat 是一个以开发者为中心的功能标志服务，团队规模不受限制，支持出色，价格合理。免费方案支持最多 10 个标志、两个环境、1 个产品和每月 500 万次请求。
  * [Featureflip](https://featureflip.io/) - Featureflip 是一个功能齐全的功能标志平台，它通过提交自己的拉取请求来删除自己的死标志。免费套餐包括 10 个标志、2 个环境、1 个项目、3 个用户，无使用上限。
  * [Flagpool](https://www.flagpool.io/en/) - 功能标志管理平台，注重简单性和易用性。免费套餐包括每月创建最多 10 个新标志、无限制的请求和定位规则。
  * [Flagsmith](https://flagsmith.com) - 放心发布功能；跨 Web、移动端和服务器端应用管理功能标志。使用我们的托管 API，部署到您自己的私有云，或在本地运行。
  * [GrowthBook](https://growthbook.io) - 开源功能标志和 A/B 测试提供商，内置贝叶斯统计分析引擎。最多 3 名用户免费，无限功能标志和实验。
  * [Rollgate](https://rollgate.io) - 欧盟托管的功能标志管理，包括计划发布、即时回滚和 A/B 测试。包含 12 个 SDK。免费套餐每月最多 500K API 请求，无限制标记，3 名团队成员，无需信用卡。
  * [Statsig](https://www.statsig.com) - 一个强大的功能管理、A/B 测试、分析等平台。其慷慨的免费方案提供无限席位、标志、实验和动态配置，每月支持最多 100 万次事件。


**[⬆️ 返回顶部](#目录)**

## 字体

  * [Befonts](https://befonts.com/) - 提供多种独特的字体供个人或商业使用。
  * [Bunny](https://fonts.bunny.net) - 注重隐私的 Google Fonts
  * [dafont](https://www.dafont.com/) - 本网站展示的字体归其作者所有，包括免费软件、共享软件、演示版或公共领域。
  * [Everything Fonts](https://everythingfonts.com/) - 提供多种工具：@font-face、单位转换器、字体微调器和字体提交工具。
  * [Font Squirrel](https://www.fontsquirrel.com/) - 免费软件字体，许可用于商业工作。我们精心挑选了这些字体，并以易于使用的格式呈现。
  * [FontGet](https://www.fontget.com/) - 有多种字体可供下载，并按标签整齐分类。
  * [fonts.xz.style](https://fonts.xz.style/) - 免费开源服务，使用 CSS 向网站提供字体族。
  * [Fontsensei](https://fontsensei.com/) - 开源 Google 字体，由用户标记。包含 CJK（中文、日文、韩文）字体标签。
  * [Fontshare](https://www.fontshare.com/) - 是一个免费字体服务。它是一个不断增长的专业级字体集合，100% 免费供个人和商业使用。
  * [Google Fonts](https://fonts.google.com/) - 许多免费字体可通过下载或指向 Google CDN 的链接轻松快速地安装到网站上。

**[⬆️ 返回顶部](#目录)**

## 表单

  * [Backforms](https://backforms.com) - 多渠道无头表单后端每月提供 300 份提交、垃圾邮件防护以及通过 WhatsApp (BYOK)、Telegram、Discord 和电子邮件的免费套餐即时警报。
  * [BootForm](https://bootform.com/) - 构建者的表单后端。免费套餐：每月 250 份提交，表格数量不受限制。电子邮件和 Discord 通知、蜜罐/CAPTCHA 和 MCP 服务器，以便 AI 编码代理可以创建和配置表单并管理提交。
  * [FabForm](https://fabform.io/) - 面向智能开发者的表单后端平台。免费方案允许每月 250 次表单提交。友好的现代 GUI。与 Google Sheets、Airtable、Slack、邮件等集成。
  * [Feathery](https://feathery.io) - 强大、对开发者友好的表单构建器。构建注册与登录、用户入职、支付流程、复杂的金融应用等。免费方案允许每月最多 250 次提交和 5 个活跃表单。
  * [feedback.fish](https://feedback.fish/) - 免费方案允许收集总共 25 条反馈提交。易于通过提供的 React 和 Vue 组件集成。
  * [FluidForms](https://fluidforms.ai/) - 具有 AI 驱动逻辑的表单构建器和后端。免费方案包括每月 100 条回复、无限表单（包括 AI 创建的表单）、Webhook 和嵌入功能。
  * [Form.taxi](https://form.taxi/) - HTML 表单提交的端点。具有通知、垃圾邮件拦截器和符合 GDPR 的数据处理功能。免费方案供基本使用。
  * [Formboost.app](https://formboost.app) - 开发人员优先的表单后端，具有简单的 HTTP 端点、每月 500 次免费提交、垃圾邮件防护、电子邮件通知以及内置的 Slack、Discord 和 Telegram 集成。无需后端。
  * [Formcarry.com](https://formcarry.com) - HTTP POST 表单端点，免费方案允许每月 100 次提交。
  * [Formester.com](https://formester.com) - 在您的网站上分享和嵌入外观独特的表单——对创建的表单数量没有限制，也没有受方案限制的功能。每月免费获得最多 100 次提交。
  * [Formgong](https://formgong.com/) - 多语言表单后端，用于生成需要联系或其他表单的网站。免费套餐：每月 250 次提交，电子邮件和电报通知。
  * [Forminit](https://forminit.com/) - 网站和应用程序的无头表单后端。免费套餐包括每月 250 次提交、100 MB 存储空间的文件上传、服务器端验证和垃圾邮件防护。使用 AI 对提交内容进行分类，通过表单分析跟踪趋势，并通过电子邮件、Slack、Discord 或 Webhooks 自动发送通知。还包括条件工作流程、Zapier 集成和 CSV 导出。
  * [FormKeep.com](https://www.formkeep.com/) - 无限表单，每月 50 次提交，垃圾邮件保护，邮件通知，以及可导出 HTML 的拖放设计器。其他功能包括自定义字段规则、团队，以及与 Google Sheets、Slack、ActiveCampaign 和 Zapier 的集成。
  * [Formkove](https://formkove.com/) - HTML 和 JS 表单的表单后端，具有 AI 垃圾邮件过滤、蜜罐和 Turnstile 支持、电子邮件通知、CSV 导出和托管 MCP 服务器。免费套餐包括每月 300 次提交，以及 AI 标签、路由和集成（Slack、Teams、Discord、Sheets、webhooks 等）的 50 次提交试用。
  * [Form Plume](https://formplume.com) - Form Plume 是 HTML 和 JavaScript 表单的表单后端。一个端点即可为您提供垃圾邮件过滤、电子邮件通知、文件上传、网络挂钩和干净的收件箱。每月 500 份提交免费。
  * [Formlane](https://smallwerk.com/formlane) - Formlane 是静态网站、网站构建器或人工智能构建应用程序的表单后端。一个端点接收电子邮件通知，其中包含回复、垃圾邮件过滤（无需验证码）和 CSV 导出。所有提交的内容都存储在法兰克福。免费套餐：每月 250 次提交，无试用。
  * [formlets.com](https://formlets.com/) - 在线表单，每月无限单页表单，每月 100 次提交，邮件通知。
  * [forms.app](https://forms.app/) - 创建具有条件逻辑、自动分数计算器和 AI 等强大功能的在线表单。使用免费方案最多可收集 100 条回复，将您的表单嵌入网站，或通过链接使用。
  * [formspark.io](https://formspark.io/) - 表单转邮件服务，免费方案允许无限表单，每月 250 次提交，由客户协助团队提供支持。
  * [Formspree.io](https://formspree.io/) - 使用 HTTP POST 请求发送邮件。免费套餐级限制为每个表单每月 50 次提交。
  * [Formsubmit.co](https://formsubmit.co/) - 为您的 HTML 表单提供简单的表单端点。永久免费。无需注册。
  * [FormTango](https://formtango.com) - 静态网站和人工智能构建的应用程序的表单后端。免费套餐：每月 100 次提交、无限表格、垃圾邮件过滤和电子邮件通知。无需账户即可通过 API 创建端点。
  * [Formware.io](https://formware.io/) - 几秒钟内创建完全响应式且吸引人的表单，无需编码知识，并免费收集无限回复！
  * [HeroTofu.com](https://herotofu.com/) - 具有机器人检测和加密存档的表单后端。通过 UI 将提交转发到邮件、Slack 或 Zapier。使用您自己的前端。无需服务器代码。免费方案提供无限表单和每月 100 次提交。
  * [HeyForm.net](https://heyform.net/) - 拖放在线表单构建器。免费套餐级允许您创建无限表单并收集无限提交。带有预构建模板、反垃圾邮件和 100MB 文件存储。
  * [Jotform.com](https://jotform.com/) - 免费创建在线表格、收集提交内容、接受付款、自动化工作流程并使用内置电子签名签署文档。免费套餐包括 5 份表格、100 份每月提交、10 份电子签名文档、10 份付款提交等。
  * [Kwes.io](https://kwesforms.com/) - 功能丰富的形式端点。非常适合静态网站。免费套餐包括最多 1 个网站，每月最多提交 50 条内容。
  * [Lucid Forms](https://lucidforms.co/) - 网站的表单端点。将工作联系表单添加到任何 HTML、JS 框架或无代码网站，而无需构建后端。免费套餐包括每月 250 次提交、电子邮件通知、智能垃圾邮件过滤和 Google 表格集成。
  * [Makeform](https://www.makeform.ai/) - 基于聊天的表单生成器。免费的表单生成器，具有无限的表单和提交内容。99% 的功能都是免费的，包括添加徽标、条件逻辑、文件上传、支付、集成和网络钩子。Pro 计划（19 美元/月）可以删除 Makeform 品牌、自定义域和团队功能。商业计划（59 美元/月）支持 RBAC、电子邮件验证和单点登录 (SSO)。
  * [Nisuform](https://nisuform.com) - 简单、简单、安全的表单后端，适用于任何网站，具有漂亮的表单模板和直观的表单生成器。AI 已与 MCP 做好准备。免费套餐包括 100 个免费提交、垃圾邮件防护和十字转门。
  * [Pageclip](https://pageclip.co/) - 免费方案允许一个站点、一个表单和每月 1,000 次提交。
  * [SimplePDF.eu](https://simplepdf.eu/embed) - 在您的网站上嵌入 PDF 编辑器，将任何 PDF 转换为可填写表单。免费方案允许无限 PDF，每个 PDF 有 3 次提交。
  * [smartforms.dev](https://smartforms.dev/) - 为您的网站提供强大且简单的表单后端，永久免费方案允许每月 50 次提交，250MB 文件存储，Zapier 集成，CSV/JSON 导出，自定义重定向，自定义响应页面，Telegram 和 Slack 机器人，单次邮件通知。
  * [staticforms.dev](https://www.staticforms.dev/) - 免费集成 HTML 表单，无需任何服务器端代码。用户提交表单后，一封包含表单内容的电子邮件将发送到您的注册地址。
  * [Survicate](https://survicate.com/) - 从所有来源提取反馈，并用一个工具发送跟进调查。使用 AI 自动分析反馈并提取见解。免费邮件、网站、产品内或移动调查、AI 调查创建器和每月 25 条回复。
  * [Tally.so](https://tally.so/) - 99% 的功能都是免费的。免费套餐级让您拥有：无限表单、无限提交、邮件通知、表单逻辑、收款、文件上传、自定义感谢页面等等。
  * [Typeform.com](https://www.typeform.com/) - 在网站上包含设计精美的表单。免费方案每个表单只允许十个字段和每月 100 条回复。
  * [Vidhook](https://vidhook.io/) - 使用令人愉悦的高回复率调查收集反馈。免费方案包括 1 个活跃调查、每个调查 25 条回复和可自定义模板。
  * [WaiverCat](https://waivercat.com) - 具有 REST API 的电子签名平台。您可以使用 webhook 接收通知。免费套餐水印签署的文件，但允许无限的信封+签名。
  * [Web3Forms](https://web3forms.com) - 用于静态和 JAMStack 网站的联系表单，无需编写后端代码。免费方案允许无限表单、无限域名和每月 250 次提交。
  * [whatayarn](https://whatayarn.com/) - 在线表格生成器。免费提供无限制的表格和回复，但须合理使用。
  * [Wufoo](https://www.wufoo.com/) - 快速表单可在网站上使用。免费方案每月限制为 100 次提交。
  * [FormNX](https://FormNX.com/) - 创建无限表单，免费获得无限提交。使用专业创建的 1000+ 表单模板或从头开始创建表单。获得邮件通知、表单逻辑、收款、文件上传、自定义感谢页面等功能。

**[⬆️ 返回顶部](#目录)**

## 生成式 AI

  * [Arize AX](https://arize.com/) - AI可观测和评估平台，帮助团队理解、评估并持续改进AI代理和应用程序。免费套餐包括无限的用户和评估、每月 25k 跨度和 1GB 摄取、15 天保留和 Signal（每月 10 期）。无需信用卡。Arize Phoenix 的自托管开源选项。
  * [Braintrust](https://www.braintrustdata.com/) - 面向生成式 AI 的评估、提示游乐场和数据管理。免费方案每周提供多达 1,000 行私有评估数据。
  * [Clair](https://askclair.ai/) - 临床 AI 参考工具。学生可免费使用专业工具套件，包括开放搜索、临床摘要、药物审查、药物相互作用、ICD-10 编码和管理。此外，还提供专业套件的免费试用。
  * [Claix](https://www.claix.dev/) - 基于 MCP 和 REST 的 AI 代理的 SQL 防火墙和范围数据库访问层，支持 PostgreSQL、MySQL、MariaDB、SQL Server 和 SQLite。强制执行多租户行范围读取（检索）和基于规则的写入检查和批准（防护）。免费套餐包括每月 50 次检索呼叫、每月 1,000 次警卫检查、1 个数据库连接和 1 个工作区，无需信用卡。[#opensource](https://github.com/claix-dev/claix-core)
  * [Comet Opik](https://www.comet.com/site/products/opik/) - 在您的开发和生产生命周期中评估、测试和发布 LLM 应用。[#开源](https://github.com/comet-ml/opik/)
  * [evalship](https://evalship.com) - 捕获人工智能提示和响应中的问题：每天发布人工智能支持的功能的简单监控和评估。免费为 2 个用户提供 1 个私人仓库，每月 250,000 个事件，30 天的历史记录。免费用于公共回购。
  * [Future AGI](https://futureagi.com) - 开源平台，用于评估、观察和改进 LLM 和 AI 智能体应用，具有追踪、评估、模拟和防护栏功能。免费套餐级包括 50GB 存储、2K 评估积分、每月 10 万次 AI 网关请求、100 万 token 的文本智能体模拟和 60 分钟语音模拟，以及无限项目/席位和 BYOK LLM 即法官（平台费用为 0 美元）。[#开源](https://github.com/future-agi/future-agi)
  * [Gonka Broker](https://gonkabroker.com/) - 通过去中心化的 Gonka.ai GPU 网络服务的开源模型的 OpenAI 兼容 API。每月 100 万以上免费代币。与许多人工智能工具轻松集成。
  * [Langfuse](https://langfuse.com/) - 开源 LLM 工程平台，帮助团队协作调试、分析和迭代其 LLM 应用。永久免费方案包括每月 5 万次观察和所有平台功能。[#开源](https://github.com/langfuse/langfuse)
  * [LangWatch](https://langwatch.ai) - 一个 LLMOps 平台，帮助 AI 团队衡量、监控和优化 LLM 应用的可靠性、成本效益和性能。借助强大的 DSPy 组件，我们实现了工程师和非技术团队之间的无缝协作，以微调并将生成式 AI 产品投入生产。免费方案包括所有平台功能、每月 1k 条追踪和 1 个工作流 DSPy 优化器。[#开源](https://github.com/langwatch/langwatch)
  * [Latitude](https://latitude.so) - 开源 (MIT) LLM 可观察性和评估平台，用于跟踪、监控和评估生产中的 AI 代理。免费入门计划包括每月 20K 积分、30 天数据保留和无限席位。[#opensource](https://github.com/latitude-dev/latitude-llm)
  * [Lumenfall.ai](https://lumenfall.ai/) - AI 媒体网关，通过兼容 OpenAI 的 API 统一访问领先的图像生成模型。平台本身免费使用，零加价，无订阅费。大多数模型的推理成本按提供商价格计费，但 FLUX.1 [schnell] FP8 为注册用户永久免费无限使用。内置故障转移和提供商弹性。
  * [Maxim](https://www.getmaxim.ai) - 一个 LLM 评估和可观测性平台，具有智能体模拟和提示游乐场功能。免费套餐级提供每月 1 万条日志、访问提示游乐场、通过 BYOK 进行模拟和评估。
  * [Mediaworkbench.ai](https://mediaworkbench.ai) - MediaWorkbench.ai 为 Azure OpenAI、DeepSeek 和 Google Gemini 模型提供 10 万个免费单词，使用户能够访问强大的代码生成、深度研究和图像创建工具。
  * [onomeo](https://onomeo.com/) - Onomeo 为您提供数十种 AI 模型的一把钥匙。使用标准 OpenAI 格式将其直接插入 Cline、SillyTavern 或 Open WebUI 等工具中。35 个模型完全免费（每个用户 60 个请求/5 小时，所有用户总计 450 个/5 小时）。每日签到积分可让您使用 Claude 和 GPT 等大型模型，但每日限额。额外学分起价为 5 美元/月。我们正处于公开测试阶段，因此预计会出现偶尔的不稳定情况。它非常适合休闲使用，但还没有准备好成为日常驾驶者。随时欢迎反馈。
  * [OpenRouter](https://openrouter.ai/models?q=free) - 提供多种免费 AI 模型，包括 DeepSeek R1、V3、Llama 和 Moonshot AI。这些模型在自然语言处理方面表现出色，适用于各种开发需求。请注意，虽然这些模型可免费使用，但它们受速率限制。此外，OpenRouter 还提供付费模型以满足更高级的需求，例如 Claude、OpenAI、Grok、Gemini 和 Nova。
  * [Pollinations.AI](https://pollinations.ai/) - 易于使用的免费图像生成 AI，提供免费 API。无需注册或 API 密钥，并有多种选项可集成到网站或工作流中。[#开源](https://github.com/pollinations/pollinations)
  * [Portkey](https://portkey.ai/) - 生成式 AI 应用的控制面板，具有可观测性套件和 AI 网关。每月免费发送和记录多达 10,000 个请求。
  * [ReportGPT](https://ReportGPT.app) - AI 驱动的写作助手。只要您带上自己的 API 密钥，整个平台都是免费的。
  * [Respan](https://www.respan.ai/) - LLM 可观测性和网关，采用一种格式适用于 200 多个模型。免费套餐包括每月 100,000 个日志、1,000 个分数、五个数据集、两个评估器和十个提示，无需信用卡。
  * [telemetry.dev](https://telemetry.dev) - 基于 OpenTelemetry 构建的 AI/LLM 应用程序的可观察性。使用令牌、成本、延迟和错误跟踪模型调用和工具步骤；通过 HTTP 从任何语言发送 OTLP 或使用 TypeScript SDK。免费套餐包括 10,000 个跨度/月、7 天保留、1 个项目和 2 个席位，无需信用卡。
  * [Transcript LOL](https://transcript.lol/) - 使用 AI 将音频或视频转换为文本。使用法学硕士生成摘要和其他见解。免费套餐包括每天 2 次转录。您可以上传文件、录制语音笔记或使用 YouTube、Instagram 等的链接。免费版本还支持 WhatsApp、Telegram 以及直接从云存储（Google Drive、Dropbox、Box 和 OneDrive）导入文件。无需 API 密钥。注册并准备使用。还有适用于手机、台式机和 Chromebook 的应用程序。
  * [Weflayr](https://weflayr.com/) - 跟踪法学硕士应用程序的每个客户的人工智能成本和利润。SDK 会记录您对 OpenAI、Anthropic、Google 和其他提供商的调用，并且这种成本可观察性始终是免费的。当您使用自己的提供商 API 密钥时，OpenAI 兼容网关也是免费的。
  * [Zenable](https://zenable.io) - 使用策略即代码构建的防护栏，即时自动修复来自 Cursor、Windsurf 和 Copilot 等工具的输出，以满足您公司的质量和合规标准。免费套餐级包括每天对 MCP 服务器的 100 次工具调用，以及每天通过 GitHub App 进行的 25 次免费自动化拉取请求审查。

**[⬆️ 返回顶部](#目录)**

## CDN 与防护

  * [bootstrapcdn.com](https://www.bootstrapcdn.com/) - 用于 bootstrap、bootswatch 和 fontawesome.io 的 CDN
  * [CacheFly](https://portal.cachefly.com/signup/free2023) - 每月最多 5 TB 的免费 CDN 流量，19 个核心 PoP，1 个域名和通用 SSL。
  * [cdnjs.com](https://cdnjs.com/) - 简单。快速。可靠。内容分发的最佳选择。cdnjs 是一个免费开源的 CDN 服务，由 Cloudflare 提供支持，受到超过 11% 网站的信赖。
  * [developers.google.com](https://developers.google.com/speed/libraries/) - Google 托管库是最流行的开源 JavaScript 库的内容分发网络
  * [Gcore](https://gcorelabs.com/) - 全球内容分发网络，每月免费 1 TB 和 100 万次请求，以及免费 DNS 托管
    免费 DNS 托管
  * [jsdelivr.com](https://www.jsdelivr.com/) - 一个免费、快速、可靠的开源 CDN。支持 npm、GitHub、WordPress、Deno 等。
  * [Microsoft Ajax](https://learn.microsoft.com/en-us/aspnet/ajax/cdn/overview) - Microsoft Ajax CDN 托管流行的第三方 JavaScript 库（例如 jQuery），使您能够轻松地将它们添加到您的 Web 应用程序中
  * [Namecheap Supersonic](https://www.namecheap.com/supersonic-cdn/#free-plan) - 免费 DDoS 防护
  * [ovh](https://www.ovhcloud.com/en-ie/security/ssl-gateway/) - 免费 DDoS 保护和 SSL 证书
  * [PromoProxy](https://promoproxy.net/) - 免费云安全 Web 网关。免费方案包括最多 5 个用户和每天 1 GB。
  * [raw.githack.com](https://raw.githack.com/) - **rawgit.com** 的现代替代品，只需使用 Cloudflare 托管文件
  * [Skypack](https://www.skypack.dev/) - 100% 原生 ES 模块 JavaScript CDN。每月每个域名 100 万次请求免费。
  * [statically.io](https://statically.io/) - 用于 Git 仓库（GitHub、GitLab、Bitbucket）、WordPress 相关资源和图像的 CDN
  * [Stellate](https://stellate.co/) - Stellate 是一个极速、可靠的 CDN，用于您的 GraphQL API，两个服务免费。
  * [toranproxy.com](https://toranproxy.com/) - Packagist 和 GitHub 的代理。永不失败的 CD。个人使用免费，一名开发者，无支持
  * [UNPKG](https://unpkg.com/) - 用于 npm 上所有内容的 CDN
  * [weserv](https://images.weserv.nl/) - 图像缓存和调整大小服务。通过全球缓存即时处理图像。

**[⬆️ 返回顶部](#目录)**

## PaaS（平台即服务）

  * [ampt.dev](https://getampt.com/) - Ampt 让团队能够在 AWS 上构建、部署和扩展 JavaScript 应用，无需复杂配置或管理基础设施。免费预览计划包括每小时 500 次调用、每天 2,500 次调用和每月 50,000 次调用。仅在付费计划中允许自定义域名。
  * [anvil.works](https://anvil.works) - 只用 Python 进行 Web 应用开发。免费套餐级，无限应用和 30 秒超时。
  * [appwrite](https://appwrite.io) - 无限项目，无项目暂停（支持 websockets）和身份验证服务。免费套餐级中每个项目 1 个数据库、3 个存储桶、5 个函数。
  * [Clever Cloud](https://clever.cloud) - 欧洲 PaaS，具有自动部署、自动扩展、托管数据库和基于 Git 的工作流。注册时包含 20 欧元免费额度，有限的 DEV 计划提供免费 MySQL 和 PostgreSQL 数据库，以及 Heptapod 和 FS Buckets 等服务的免费额度。
  * [Choreo](https://wso2.com/choreo/) - AI 原生内部开发者平台即服务。免费套餐级包括最多 5 个组件和每月 100 美元额度。
  * [codenameone.com](https://www.codenameone.com/) - 开源、跨平台的移动应用开发工具链，面向 Java/Kotlin 开发者。免费用于商业用途，项目数量不受限制
  * [Cohesivity](https://cohesivity.ai) - 无头后端和服务，专为人工智能代理而构建。包括托管、数据库、存储、LLM 和第三方 API。代理报名。免费套餐包括 10 个项目、100K 边缘请求、10 GB 对象存储、100 封电子邮件以及每月 5 美元的 AI 和搜索积分。
  * [Daestro](https://daestro.com) - 跨云提供商和本地运行计算作业。免费套餐级包括最多 10 个并发作业运行、2 个计算生成、自托管计算、1 个云提供商、1 个容器注册表和 1 个 cron 作业。
  * [Deplexo](https://deplexo.com/) - 以开发人员为中心的 PaaS，用于通过基于 Git 的部署、自定义域、自动 HTTPS 和 Dockerfile 支持来部署和托管应用程序。运行 Node.js、Python、Go、Java、Rust、PHP、静态站点等。免费套餐包括 1 个具有 0.25 vCPU、128 MB RAM、250 MB 磁盘和 100 GB 带宽的应用程序。
  * [domcloud.co](https://domcloud.co) - Linux 托管服务，提供 GitHub CI/CD、SSH 和 MariaDB/Postgres 数据库。免费版本有 1 GB 存储和每月 1 GB 网络限制，并且限于免费域名。
  * [encore.dev](https://encore.dev/) - 使用静态分析的后端框架，提供自动基础设施、无样板代码等。包括用于爱好项目的免费云托管。
  * [EthioDeploy](https://ethiodeploy.com/) - 托管和代理编码平台，包含内置分析、数据库、GitHub CI/CD、免费子域、CLI、AI 编码代理。免费套餐允许一个项目使用 256 MB RAM / 0.5 CPU，在 30 分钟空闲后休眠，512 MB 数据库和默认模型上的 100,000 个代币一次。
  * [faable.com](https://faable.com/) - 通过 Python 和 Node.js 框架自动检测来部署应用程序。免费套餐包括每个项目 1 个 0.5 CPU / 1 GB RAM 实例、10 GB 带宽、每天 10 次成功部署、自动 SSL 和内置 WAF，以及 OAuth 2.0 / OIDC 身份验证。应用程序在没有流量 2 小时后休眠。欧洲服务器。
  * [gigalixir.com](https://gigalixir.com/) - Gigalixir 为 Elixir/Phoenix 应用提供一个永不休眠的免费实例和一个受限的免费套餐级 PostgreSQL 数据库（2 个连接、10,000 行、无备份）。
  * [Northflank](https://northflank.com) - 使用强大的 UI、API 和 CLI 构建和部署微服务、作业和托管数据库。从版本控制和外部 Docker 注册表无缝扩展容器。免费套餐级包括两个服务、两个 cron 作业和 1 个数据库。
  * [Ownkube](https://ownkube.io) - 个人软件云。使用您的编码代理部署应用程序、工作人员、作业和托管数据库，并使用永不过期的 5 美元预付信用额度。免费套餐：入门计划在您自己的 AWS 账户中的一个实例上运行所有内容，无需信用卡（您为实例向 AWS 付费）。
  * [pipedream.com](https://pipedream.com) - 为开发者构建的集成平台。基于任何触发器开发任何工作流。工作流是您可以[免费](https://docs.pipedream.com/pricing/)运行的代码。无需管理服务器或云资源。
  * [pythonanywhere.com](https://www.pythonanywhere.com/) - 云 Python 应用托管。初学者账户免费，在 your-username.pythonanywhere.com 域名上有 1 个 Python Web 应用、512 MB 私有文件存储、1 个 MySQL 数据库
  * [Ravion](https://www.ravion.com/) - 使用 Git 推送式工作流程在您自己的 AWS 账户上部署 Web 服务、数据库等。个人计划对一名用户免费，最多可使用 50 个模块、2,000 分钟的管道时间以及每月 20 美元的 AI 代币。AWS 成本通过 AWS 计费，但您可以使用积分和 AWS 免费套餐。
  * [Runsite](https://runsite.app/) - 欧洲 PaaS，可从 GitHub 自动部署 Web 服务或静态站点（1 个 Web 0.1 vCPU/256 MB 免费）、托管 PostgreSQL 和 Valkey(Redis)（免费 30 天）、事务性电子邮件（每月免费 3,000 封电子邮件）、S3 兼容存储（5 GB/免费），所有您启动网站所需的一切。服务器位于德国。
  * [SnapDeploy](https://snapdeploy.dev/) - Docker 容器或 GitHub 仓库，托管在 AWS 上。免费套餐：最多 4 个容器，每月运行 100 小时，每天部署 10 次。闲置 15 分钟后休眠，并在下一个请求时唤醒。没有信用卡。
  * [Staxa](https://staxa.dev/) - 多租户应用程序托管：每个租户通过 Web 应用程序或 API 集成在隔离的 Kubernetes 命名空间中获取自己的应用程序、数据库、子域和 TLS。免费套餐包括 2 个租户，每个租户最多有 2 个服务（0.5 个 vCPU，512 MB），免费应用程序在闲置 24 小时后休眠。
  * [The Vibe Hosting](https://thevibehosting.com/) - 为编码代理提供无摩擦的氛围托管。一次卷曲即可在几秒钟内让您的代理获得 HTTPS 子域上的根 Linux 机器。免费套餐：2 核、512 MB 服务器 24/7，配有经过验证的手机，无需信用卡。
  * [Uppcoder](https://portal.uppcoder.com/) - 全栈开发环境托管在自己的基础设施上，具有可选框架、带有 ssh 访问权限的 https 背后的数据库引擎、编辑器中的 vscode + 终端。免费套餐：始终开启、2GB 磁盘和 2GB 内存。无需卡。
  * [velixir](https://velixir.net/) - 欧盟托管的 PaaS，可使用任何语言（Node.js、Python、Go、Ruby、PHP、Java、Elixir、Rust、.NET 等）从源代​​码构建 Web 应用程序，无需 Dockerfile。免费套餐包括一个空闲时休眠的应用程序（0.25 vCPU、256 MB RAM）、具有 TLS 的自定义域，并且无需信用卡。
  * [WunderGraph](https://cloud.wundergraph.com) - 一个开源平台，让您可以快速构建、发布和管理现代 API。内置 CI/CD、GitHub 集成和自动 HTTPS。[免费方案](https://wundergraph.com/pricing)最多 3 个项目、1GB 出口流量、每月 300 分钟构建时间
  * [YepCode](https://yepcode.io) - 在无服务器环境中连接 API 和服务的一体化平台。它带来了 NoCode 工具的所有敏捷性和好处，但又具有使用编程语言的全部能力。免费套餐级包括 [1.000 yeps](https://yepcode.io/pricing/)。

**[⬆️ 返回顶部](#目录)**

## BaaS（后端即服务）

  * [Activepieces](https://www.activepieces.com) - 构建自动化流，在应用后端连接多个应用。例如，当应用中触发事件时发送 Slack 消息或添加 Google Sheet 行。每月最多 5,000 个任务免费。
  * [back4app.com](https://www.back4app.com) - Back4App 是一个基于 Parse Platform 的易于使用、灵活且可扩展的后端。
  * [backendless.com](https://backendless.com/) - 移动和 Web BaaS，免费提供 1 GB 文件存储、每月 50,000 次推送通知，以及表中 1000 个数据对象。
  * [connectycube.com](https://connectycube.com) - 无限聊天消息、点对点语音和视频通话、文件附件和推送通知。最多 1000 用户的应用免费。
  * [convex.dev](https://convex.dev/) - 反应式后端即服务，托管您的数据（具有关系和可序列化 ACID 事务的文档）、无服务器函数和 WebSockets，用于向各种客户端流式传输更新。小型项目免费 —— 最多 100 万条记录，每月 500 万次函数调用。
  * [FastHook](https://www.fasthook.io/) - 连接您的应用程序以自动执行任务。免费套餐包括每月 5,000 个积分，并支持最多 3 个活动工作流程。
  * [Flutter Flow](https://flutterflow.io) - 无需编写一行代码即可构建您的 Flutter 应用 UI。还具有 Firebase 集成。免费套餐包括完全访问 UI 构建器和免费模板。
  * [getstream.io](https://getstream.io/) - 在几小时内而不是几周内构建可扩展的应用内聊天、消息传递、视频和音频以及动态流
  * [IFTTT](https://ifttt.ai/) - 自动化您喜爱的应用程序和设备。免费 2 个小程序
  * [Integrately](https://integrately.com) - 单击一下即可自动化繁琐的任务。免费提供 100 个任务，15 分钟更新时间，五个活跃的自动化，Webhook。
  * [LeanCloud](https://leancloud.app/) - 移动后端。免费提供 1GB 数据存储、256MB 实例、每天 3K 次 API 请求和每天 10K 次推送。（API 与 Parse Platform 非常相似）
  * [nhost.io](https://nhost.io) - 用于 Web 和移动应用的无服务器后端。免费方案包括 PostgreSQL、GraphQL（Hasura）、身份验证、存储和无服务器函数。
  * [onesignal.com](https://onesignal.com/) - 无限制的免费推送通知。每月发送 10,000 封电子邮件，联系人数量不受限制，并可使用自动预热功能。
  * [paraio.com](https://paraio.com) - 后端服务 API，具有灵活的身份验证、全文搜索和缓存。一个应用免费，1GB 应用数据。
  * [pubnub.com](https://www.pubnub.com/) - 每月最多 100 万条消息和 100 个日常活跃设备的免费推送通知
  * [pusher.com](https://pusher.com/beams) - 免费无限推送通知，面向 2000 月活跃用户。iOS 和 Android 设备的单一 API。
  * [simperium.com](https://simperium.com/) - 即时自动地将数据移动到各处，多平台，无限发送和存储结构化数据，最多 2,500 用户/月
  * [snill.ai](https://snill.ai) - AI 无代码平台，将简单语言描述转变为包含关系数据库、仪表板、工作流程、REST API 和 Webhooks 的完整业务系统。单独操作员的免费套餐包括 2 个应用程序、1,000 条记录和每天 10 个 AI 请求。
  * [Supabase](https://supabase.com) - 用于构建后端的开源 Firebase 替代品。免费方案提供身份验证、实时数据库和对象存储。
  * [tyk.io](https://tyk.io/) - API 管理，具有身份验证、配额、监控和分析功能。免费云产品
  * [zapier.com](https://zapier.com/) - 连接您使用的应用以自动化任务。每 15 分钟五个 zap，每月 100 个任务
更新时间、五个活动自动化、网络钩子。


**[⬆️ 返回顶部](#目录)**

## 低代码平台

  * [appsmith](https://www.appsmith.com/) - 低代码项目，用于构建管理面板、内部工具和仪表板。与 15+ 数据库和任何 API 集成。
  * [BudiBase](https://budibase.com/) - Budibase 是一个开源低代码平台，可在几分钟内创建内部应用。支持 PostgreSQL、MySQL、MSSQL、MongoDB、Rest API、Docker、K8s
  * [Clappia](https://www.clappia.com) - 一个低代码平台，专为构建业务流程应用而设计，具有可自定义的移动和 Web 应用。提供拖放界面，支持离线功能、实时位置追踪等功能，并与各种第三方服务集成
  * [lil'bots](https://www.lilbots.io/) - 在线编写和运行脚本，利用免费的内置 API，如 OpenAI、Anthropic、Firecrawl 等。非常适合构建 AI 智能体/内部工具并与团队共享。免费套餐级包括完全访问 API、AI 编码助手和每月 10,000 执行积分。
  * [manubes](https://www.manubes.com) - 功能强大的无代码云平台，专注于工业生产管理。一名用户免费，每月 100 万次工作流活动（[也提供德语版本](https://www.manubes.de)）。
  * [Mendix](https://www.mendix.com/) - 面向企业的快速应用开发，无限可访问的沙盒环境支持所有用户，每个应用 0.5 GB 存储和 1 GB RAM。此外，Studio 和 Studio Pro IDE 在免费套餐级中也允许使用。
  * [outsystems.com](https://www.outsystems.com/) - 企业级 Web 开发 PaaS，适用于本地或云端，免费的"个人环境"产品允许无限代码和最多 1 GB 数据库
  * [ReTool](https://retool.com/) - 用于构建内部应用的低代码平台。Retool 非常易于定制。如果您可以用 JavaScript 和 API 编写它，您就可以在 Retool 中实现。免费套餐级允许每月最多 5 名用户、无限应用和 API 连接。
  * [ToolJet](https://www.tooljet.com/) - 可扩展的低代码框架，用于构建业务应用。连接到数据库、云存储、GraphQL、API 端点、Airtable 等，并使用拖放应用构建器构建应用。
  * [UI Bakery](https://uibakery.io) - 低代码平台，可更快地构建自定义 Web 应用。支持使用拖放构建 UI，并通过 JavaScript、Python 和 SQL 进行高度自定义。提供云和自托管解决方案。最多 5 名用户免费。

**[⬆️ 返回顶部](#目录)**

## 虚拟主机

  * [Alwaysdata](https://www.alwaysdata.com/) - 1 GB 免费虚拟主机，支持 MySQL、PostgreSQL、RabbitMQ、.NET、Deno、Elixir、Go、Java、Lua、Node.js、PHP、Python、Ruby、Rust。自定义 Web 服务器，可通过 FTP、WebDAV 和 SSH 访问。包括邮箱、邮件列表和应用安装程序。免费方案不提供自定义域名。
  * [Awardspace.com](https://www.awardspace.com) - 免费虚拟主机 + 免费短域名、PHP、MySQL、应用安装程序、邮件发送且无广告。
  * [BitHut](https://bithut.app) - 网站、机器人和脚本的智能托管，为整个团队提供一个共享内存。通过 MCP 或 GitHub 和 GitLab 直接从 AI 助手部署您的工作，并将项目内存保存为文档、决策日志和个人笔记。免费套餐：一个无时间限制的静态站点，一个带 HTTPS 和 CDN 的自定义域，无需信用卡。
  * [boomurl](https://boomurl.com) - 将静态站点（HTML/Markdown/图像/PDF 或整个文件夹）发布到即时 HTTPS URL，无需账户；免费套餐显示一个小横幅。支持自定义域名。
  * [Bubble](https://bubble.io/) - 可视化编程，无需代码即可构建 Web 和移动应用，免费版带有 Bubble 品牌标识。
  * [dAppling Network](https://www.dappling.network/) - 面向 Web3 前端的去中心化虚拟主机平台，专注于提高正常运行时间和安全性，并为用户提供额外的访问点。
  * [DigitalOcean](https://www.digitalocean.com/pricing) - 在 App Platform Starter 层上免费构建和部署三个静态站点。
  * [FreeFlarum](https://freeflarum.com/) - 社区驱动的免费 Flarum 托管，最多支持 250 名用户（捐赠可移除页脚水印）。
  * [Harvis.dev](https://harvis.dev) - 通过 CLI (`npx harvis`) 进行静态站点托管，无需配置文件或构建步骤。包括免费子域名、免费表单提交集合、GitHub Actions 集成、CloudFlare CDN、免费 SSL。
  * [Koyeb](https://www.koyeb.com/) - 无服务器平台，提供免费 Hobby 计划，每月提供 550 个免费计算小时（512 MB RAM 免费套餐）、1 个免费 PostgreSQL 数据库和自定义域 SSL。
  * [MDB GO](https://mdbgo.com/) - 一个项目免费托管，容器 TTL 为两周，每个项目 500 MB RAM，SFTP - 1G 磁盘空间。
  * [Mirin](https://mirin.com) - 具有人工智能网站构建器和可视化编辑器的小型企业网站平台和托管。从免费的主页重新设计开始；免费套餐包括 mymirin.com 地址上的 1 个托管网站、最多 3 个页面、可视化编辑以及每 30 天 10 个 AI 积分（使用 Made with Mirin 积分（无需银行卡））。
  * [Neocities](https://neocities.org) - 静态，1 GB 免费存储，200 GB 带宽。
  * [Netlify](https://www.netlify.com/) - 免费构建、部署和托管静态站点/应用，每月 300 积分（相当于 30 GB 带宽）。
  * [Pagehaus](https://pagehaus.app) - 托管纯 HTML 网站，通过 SFTP 或在浏览器中上传。免费套餐：1 个站点、250 MB 存储、每月 20 GB 传输、pagehaus.site 子域上的 HTTPS、联系表单、服务器端包含和无 cookie 分析。没有有效期，没有卡。
  * [PandaStack](https://www.pandastack.io/) - 面向开发者的生态系统，包括不同格式的虚拟主机（静态虚拟主机、基于容器的虚拟主机、wordpress 和许多其他托管应用，只需几次点击即可使用）。一个免费虚拟主机（静态或容器化）和一个免费数据库，100GB 带宽和每月 300 分钟构建时间。
  * [pantheon.io](https://pantheon.io/) - Drupal 和 WordPress 托管、自动化 DevOps 和可扩展基础设施。开发者和代理商免费使用。无自定义域名。
  * [Qoddi](https://qoddi.com) - 类似于 Heroku 的 PaaS 服务，以开发者为中心，功能全包。免费套餐级用于静态资源、预发布和开发者应用。
  * [readthedocs.com](https://readthedocs.com/) - 免费文档托管，包括版本控制、PDF 生成等
  * [Reliant](https://reliantlabs.io) - 使用生产最佳实践托管、监控和部署您的服务。跟踪、持续分析、指标和日志完全嵌入并与每个版本相关联，使您可以根据需要进行识别和自动回滚。每个组织一个免费静态站点，1 GiB 存储空间，每月 10 GiB 流量，带 HTTPS 的 CDN，自定义域，无需卡，使用开源 forge CLI 部署。
  * [render.com](https://render.com) - 统一云平台，用于构建和运行应用和站点，提供免费 SSL、全球 CDN、专用网络、Git 自动部署，以及 Web 服务、数据库和静态网页的完全免费方案。
  * [Revdoku](https://revdoku.com/) — 直接从 ChatGPT、Claude、Codex 和其他 AI 智能体发布文件、报告、自定义微型网站，作为公共或受密码保护的网站。免费套餐级：2GB 存储、2 个活跃站点/应用、1 个数据库（25 MB）、3 个 AI 连接、每个存储桶 1k 个文件（每个文件 100 MB）、基础分析。
  * [ShipStatic](https://shipstatic.com) - 静态托管您的 AI 代理可以自行驱动：`npx @shipstatic/ship ./dist` 并且该站点是实时的，无需安装，无需注册，无需仓库，无需构建。MCP、SDK 和 API 也是如此。免费账户使站点永久保持自动 HTTPS、全球边缘交付和不限流量的带宽；自定义域名是付费的。
  * [Solta](https://solta.now) - Solta 将文件转换为具有自己链接的站点。粘贴 HTML、放置文件夹或 PDF，然后共享。MCP 连接器允许 Claude、ChatGPT 和任何其他支持 MCP 的 AI 应用程序为您发布和更新网站。免费套餐包括 2 个实时站点、100 MB 存储空间和最多 10 MB 的上传空间。无需账户即可发布作品。
  * [SourceForge](https://sourceforge.net/) - 免费查找、创建和发布开源软件
  * [surge.sh](https://surge.sh/) - 面向前端开发者的静态 Web 发布。无限站点，支持自定义域名
  * [tilda.cc](https://tilda.cc/) - 一个站点，50 个页面，50 MB 存储，只有 170+ 个可用块中的主要预定义块，无字体，无网站图标，无自定义域名
  * [Vercel](https://vercel.com/) - 使用免费 SSL、全球 CDN 和每次 `git push` 时独特的预览 URL 构建、部署和托管 Web 应用。非常适合 Next.js 和其他静态站点生成器。
  * [Versoly](https://versoly.com/) - 专注于 SaaS 的网站构建器 - 无限网站、70+ 个区块、五个模板、自定义 CSS、网站图标、SEO 和表单。无自定义域名。
* [Stormkit](https://www.stormkit.io) - 用于构建、托管和部署现代前端和 JavaScript 应用程序的自托管 Vercel 替代方案。免费套餐包括 1 个应用程序、50 GB 带宽、无限制的自定义域和免费 SSL。

**[⬆️ 返回顶部](#目录)**

## DNS

  * [1.1.1.1](https://developers.cloudflare.com/1.1.1.1/) - 免费公共 DNS 解析器，由 Cloudflare 提供，快速且安全（加密您的 DNS 查询）。有助于绕过您的互联网提供商的 DNS 阻止，防止 DNS 查询间谍活动，并[阻止成人和恶意软件内容](https://developers.cloudflare.com/1.1.1.1/1.1.1.1-for-families)。也可以[通过 API](https://developers.cloudflare.com/1.1.1.1/encrypted-dns/dns-over-https/make-api-requests) 使用。注意：只是一个 DNS 解析器，不是 DNS 托管商。
  * [1984.is](https://www.1984.is/product/freedns/) - 免费 DNS 服务，带有 API 和许多其他免费 DNS 功能。
  * [cloudns.net](https://www.cloudns.net/) - 免费 DNS 托管，最多 1 个域名，50 条记录
  * [deSEC](https://desec.io) - 免费 DNS 托管，支持 API，安全设计。运行在开源软件上，由 [SSE](https://www.securesystems.de/) 支持。
  * [dns.he.net](https://dns.he.net/) - 免费 DNS 托管服务，支持动态 DNS
  * [dnspod.com](https://www.dnspod.com/) - 免费 DNS 托管。
  * [DNSvivo](https://dnsvivo.com/) - 免费托管 DNS，具有自动故障转移、加权负载平衡和动态 DNS (DDNS)。包括 2 个域、从 5 个位置监控的 5 个 IP 地址以及 3 个 DDNS 记录。
  * [duckdns.org](https://www.duckdns.org/) - 免费 DDNS，免费套餐级最多 5 个域名。提供各种设置的配置指南。
  * [Dynv6.com](https://dynv6.com/) - 免费 DDNS 服务，支持 [API](https://dynv6.com/docs/apis)，可管理多种 DNS 记录类型（如 CNAME、MX、SPF、SRV、TXT 等）。
  * [freedns.afraid.org](https://freedns.afraid.org/) - 免费 DNS 托管。此外，基于众多公共用户[贡献的域名](https://freedns.afraid.org/domain/registry/)提供免费子域名。注册后从"子域名"菜单获取免费子域名。
  * [Glauca](https://docs.glauca.digital/hexdns/) - 免费 DNS 托管，最多 3 个域名，支持 DNSSEC
  * [Hetzner](https://www.hetzner.com/dns-console) - Hetzner 提供的免费 DNS 托管，支持 API。
  * [huaweicloud.com](https://www.huaweicloud.com/intl/en-us/product/dns.html) - 华为提供的免费 DNS 托管
  * [luadns.com](https://www.luadns.com/) - 免费 DNS 托管，三个域名，所有功能都有合理的限制
  * [namecheap.com](https://www.namecheap.com/domains/freedns/) - 免费 DNS。域名数量没有限制
  * [nextdns.io](https://nextdns.io) - 基于 DNS 的防火墙，每月 30 万次免费查询
  * [noip.at](https://noip.at/) - 免费 DDNS 服务，无需注册、追踪、记录或广告。域名无限制。
  * [noip](https://www.noip.com/) - 动态 DNS 服务，最多 3 个主机名免费，每 30 天确认一次
  * [Nomadns](https://nomadns.net) - 免费开源 DDNS 服务。每个账户 3 个子域，每个子域最多 10 个设备主机名、IPv4/IPv6、HTTPS 更新、DNSSEC 和 ACME DNS-01。
  * [nip.io](https://nip.io/) - 免费 DNS 服务，当使用带有嵌入式 IP 地址的主机名进行查询时，会返回该 IP 地址。
  * [zilore.com](https://zilore.com/en/dns) - 5 个域名的免费 DNS 托管。
  * [zoneedit.com](https://www.zoneedit.com/free-dns/) - 免费 DNS 托管，支持动态 DNS。
  * [Zonomi](https://zonomi.com/) - 免费 DNS 托管服务，DNS 即时传播。免费方案：1 个 DNS 区域（域名），最多 10 条 DNS 记录。

**[⬆️ 返回顶部](#目录)**

## 域名

  * [DigitalPlat](https://domain.digitalplat.org) - 免费子域名。
  * [DNSHE](https://www.dnshe.com/) - 跨多个域后缀的免费子域注册，并支持自定义名称服务器。
  * [isroot.in](https://isroot.in) - 免费 isroot.in 子域名。
  * [pp.ua](https://nic.ua/) - 免费 pp.ua 子域名。

**[⬆️ 返回顶部](#目录)**

## IaaS（基础设施即服务）

  * [4EVERLAND](https://www.4everland.org/) - 兼容 AWS S3 - API、界面操作、CLI 和其他上传方式，以安全、便捷、高效的方式从 IPFS 和 Arweave 网络上传和存储文件。注册用户可免费获得 6 GB IPFS 存储和 300MB Arweave 存储。任何小于 150 KB 的 Arweave 文件上传都是免费的。
  * [backblaze.com](https://www.backblaze.com/b2/) - Backblaze B2 云存储。免费提供 10 GB（类 Amazon S3）对象存储，无时间限制
  * [filebase.com](https://filebase.com/) - 由区块链驱动的 S3 兼容对象存储。5 GB 免费存储，无限期。
  * [InstaBox](https://instabox.sh/) - 面向 AI 代理和开发人员的 Cloud Linux 机器，在预装 Docker 和常用工具链的 Firecracker microVM 上运行。免费套餐：一台 4 vCPU / 8 GiB 机器、20 GiB 磁盘、5 个快照和每月 100 GiB 出口，无需信用卡。不是持久性 VPS：空闲计算机在闲置 30 分钟后暂停，每个会话最多运行 8 小时。
  * [Modal](https://modal.com) - 人工智能驱动的IaaS；提供每月 30 美元的免费积分；第一个 TB 月的持久存储不会消耗积分
  * [Out Plane](https://outplane.com) - 用于编码代理的云沙箱（机库）以及德国的应用程序托管。免费：机库、云机器，Claude Code、Codex 和 Cursor 等代理在其中运行，无需信用卡；代理使用您自己的计划或 API 密钥。应用程序托管需付费，每月 9 美元起，并可免费试用 14 天。

**[⬆️ 返回顶部](#目录)**

## 托管数据服务

  * [8base.com](https://www.8base.com/) - 8base 是一个全栈低代码开发平台，为 JavaScript 开发者构建，基于 MySQL 和 GraphQL 以及无服务器后端即服务。它允许您使用 UI 应用构建器快速开始构建 Web 应用程序并快速扩展，免费套餐级包括：行数：2,500，存储：500，无服务器计算：1Gb/h，客户端应用用户：5。
  * [airtable.com](https://airtable.com/) - 看起来像电子表格，但它是一个关系数据库，无限个库，每个库 1,200 行，每月 1,000 次 API 请求
  * [Aiven](https://aiven.io/) - Aiven 在其开源数据平台上提供免费的 PostgreSQL 和 Valkey（兼容 Redis）计划。单节点、1 个 CPU、1GB RAM 和 1GB 存储。轻松迁移到更广泛的计划或跨云。
  * [BackupDrill](https://backupdrill.com) - 将 Supabase 项目备份到您自己的 S3/R2/B2 存储桶，然后运行计划的恢复演练以证明备份恢复。提供免费套餐，每周为一个项目备份一次，并在第一次备份时进行一次恢复演练。
  * [CockroachDB Cloud](https://www.cockroachlabs.com/pricing/) - 免费套餐每月免费提供 5000 万个 RU 和 10 GiB 存储空间（相当于 15 美元）。([请求单位是什么](https://docs.cockroachlabs.com/docs/cockroachcloud/metrics-request-units))
  * [codehooks.io](https://codehooks.io/) - 易于使用的 JavaScript 无服务器 API/后端和 NoSQL 数据库服务，具有函数、类 Mongodb 查询、键/值查找、作业系统、实时消息、工作队列、强大的 CLI 和基于 Web 的数据管理器。免费方案有 5GB 存储，每分钟 60 次 API 调用。包含 2 名开发者。无需信用卡。
  * [Couchbase Capella](https://www.couchbase.com/products/capella/) - 部署永久免费套餐的完全托管数据库集群，1 个节点，8GB 存储，专为开发者打造，用于创建从物联网到 AI 的下一代应用
  * [CrateDB](https://cratedb.com/) - 用于实时分析的分布式开源 SQL 数据库。[免费套餐 CRFREE](https://crate.io/lp-crfree)：1 个节点，2 个 CPU、2 GiB 内存、8 GiB 存储。每个组织一个集群，无需付款方式。
  * [filess.io](https://filess.io) - filess.io 是一个平台，您可以在其中免费创建两个数据库，每个数据库最多 10 MB，支持以下 DBMS：MySQL、MariaDB、MongoDB 和 PostgreSQL。
  * [InfluxDB](https://www.influxdata.com/) - 时间序列数据库，免费提供每 5 分钟最多 3MB 写入、每 5 分钟 30MB 读取和 10,000 个基数系列
  * [Layerbase](https://layerbase.com/) - 2 个免费托管数据库，可供选择：Postgres、MariaDB、Redis、Valkey、DuckDB、SQLite、libSQL 和 TypeDB。全部使用 TLS。8 个免费引擎中的 7 个分支，每个数据库 1 个分支 - 免费的吞吐量限制为 10 GB/天、50 GB/周、150 GB/月。更高级别上还有 10 个额外的引擎，没有仪表。
  * [MemCachier](https://www.memcachier.com/) - 托管 Memcache 服务。最多 25MB、1 个代理服务器和基本分析免费
  * [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) - 免费套餐提供 512 MB
  * [Neo4j Aura](https://neo4j.com/cloud/aura/) - 托管原生图数据库管理系统/分析平台，具有 Cypher 查询语言和 REST API。图大小限制（20 万个节点、40 万个关系）。
  * [Neon](https://neon.com) - 托管 Postgres，每个项目 0.5 GB 存储，100 个项目，每个项目 10 个分支，每个项目每月 100 CU 小时的计算，自动缩放至 2 CU，5 分钟后缩放至零。包括与 S3 兼容的对象存储，每个项目具有 5 GB 的数据库分支。每个项目 5 GB 网络传输，在所有产品之间共享。
  * [Nile](https://www.thenile.dev/) - 面向 B2B 应用的 Postgres 平台。无限数据库，始终可用，不关机，1GB 总存储，5000 万查询令牌，自动扩展，无限向量嵌入
  * [Prisma Postgres](https://prisma.io/postgres) - 超快速托管 Postgres (PostgreSQL 17)，基于 unikernels 构建，在裸机上运行，​​零冷启动。免费套餐包括 1.01 GB 存储空间、每月 20 万次操作和 50 个数据库，无需信用卡。可与任何 Postgres 客户端或 ORM 配合使用。
  * [Qdrant](https://qdrant.tech/) - 用于嵌入数据的向量数据库，单节点集群，0.5 vCPU、1GB RAM 和 4GB 磁盘。
  * [Raff](https://rafftechnologies.com/products/managed-databases) - 托管 PostgreSQL、MySQL 和 Valkey，每个账户 1 个免费数据库，永不过期，1 个 vCPU、1 GB RAM 和 2 GB 存储（Valkey：512 MB 内存），PostgreSQL 上有 20 个直接连接和 200 个池连接，每个数据库上有 TLS，7 天无连接后暂停，约一分钟后恢复。无出口费。
  * [restdb.io](https://restdb.io/) - 一个快速简单的 NoSQL 云数据库服务。使用 restdb.io，您可以获得模式、关系、自动 REST API（支持类 MongoDB 查询）以及用于处理数据的高效多用户管理 UI。免费方案允许 3 个用户、2500 条记录和每秒 1 个 API 请求。
  * [ReviveDB](https://revivedb.dev/) - 返回您的 Supabase 应用程序的方法。ReviveDB 保留数据库和身份验证、存储文件、边缘功能和支持的项目配置的恢复点，并且仅在数据库恢复并进行比较后才调用备份。免费套餐涵盖一个项目，每周备份和三个恢复点。
  * [SeaTable](https://seatable.com/) - 由 Seafile 团队构建的灵活的、类似电子表格的数据库。无限表、2,000 行、1 个月版本控制、最多 25 名团队成员。
  * [skyvia.com](https://skyvia.com/) - 云数据平台提供免费套餐，所有计划在测试版期间完全免费
  * [StackBy](https://stackby.com/) - 一个结合了电子表格的灵活性、数据库的强大功能以及与您喜爱的业务应用的内置集成的工具。免费方案包括无限用户、十个堆栈和每个堆栈 2GB 附件。
  * [Tinybird](https://tinybird.co) - 无服务器托管的 ClickHouse，通过 HTTP 进行无连接数据摄取，允许您将 SQL 查询发布为托管 HTTP API。免费套餐没有时间限制，10GB 存储 + 每天 1000 次 API 请求。
  * [Turso by ChiselStrike](https://turso.tech/) - Turso 是边缘数据库中的 SQLite 开发者体验。Turso 提供永久免费入门计划，总存储 9 GB，最多 500 个数据库，最多 3 个位置，每月 10 亿行读取，以及 SQLite 本地开发支持。
  * [Upstash](https://upstash.com/) - 无服务器 Redis，免费套餐每月最多 50 万次命令，最大数据库大小 256MB，20 个并发连接

**[⬆️ 返回顶部](#目录)**

## 隧道、WebRTC、WebSocket 服务器和其他路由器

  * [cname.dev](https://cname.dev/) - 免费且安全的动态反向代理服务。
  * [conveyor.cloud](https://conveyor.cloud/) - Visual Studio 扩展可将 IIS Express 公开到本地网络或通过隧道公开到公共 URL。
  * [Expose](https://expose.dev/) - 通过安全隧道公开本地站点。免费套餐包括 EU 服务器、随机子域和单用户。
  * [Hamachi](https://www.vpn.net/) - LogMeIn Hamachi 是一项托管 VPN 服务，可让您通过免费套餐安全地将类似 LAN 的网络扩展到分布式团队，该计划允许最多 5 人的无限网络
  * [Hookdeck](https://hookdeck.com/pricing) - 随时随地开发、测试和监控您的 webhook。每月 10 万次请求和 10 万次尝试，保留三天。
  * [localhost.run](https://localhost.run/) - 通过隧道将本地运行的服务器公开到公共 URL。
  * [localtonet](https://localtonet.com/) - 适用于 HTTP、TLS、TCP、UDP、文件服务器（默认、SFTP、WebDAV）和代理隧道（HTTP、SOCKS5、Shadowsocks、VLESS）的多协议隧道。免费套餐：1 个隧道、1GB/月带宽、30 分钟超时（不包括 HTTP 隧道）。
  * [localtunnel](https://theboroer.github.io/localtunnel-www/) - 通过隧道将本地运行的服务器公开到公共 URL。免费托管版本和[开源](https://github.com/localtunnel/localtunnel)。
  * [LocalXpose](https://localxpose.io) - 反向代理使您能够将本地主机服务器公开到互联网。免费套餐的隧道寿命为 15 分钟。
  * [ngrok.com](https://ngrok.com/) - 通过隧道将本地运行的服务器公开到公共 URL。
  * [Pinggy](https://pinggy.io) - 使用单个命令即可获取本地主机的公共 URL，无需下载。HTTPS / TCP / TLS 隧道。免费套餐的隧道寿命为 60 分钟。
  * [Radmin VPN](https://www.radmin-vpn.com/) - 通过支持 VPN 的类似 LAN 的网络将多台计算机连接在一起。无限的同行。（Hamachi替代品）
  * [serveo](https://serveo.net/) - 将本地服务器暴露给互联网。无需安装，无需注册。免费子域名，没有限制。
  * [stun:global.stun.twilio.com:3478?transport=udp](stun:global.stun.twilio.com:3478?transport=udp) - Twilio STUN
  * [stun:stun.l.google.com:19302](stun:stun.l.google.com:19302) - 谷歌 STUN
  * [Tailscale](https://tailscale.com/) - 零配置 VPN，使用开源 WireGuard 协议。安装在 MacOS、iOS、Windows、Linux 和 Android 设备上。可供 100 台设备和 3 位用户使用的个人免费套餐。
  * [webhookrelay.com](https://webhookrelay.com) - 管理、调试、扇出并将所有 Webhooks 代理到公共或内部（即本地主机）目的地。此外，通过获取公共 HTTP 端点 (`https://yoursubdomain.webrelay.io <----> http://localhost:8080`)，通过隧道公开在专用网络中运行的服务器。
  * [Xirsys](https://www.xirsys.com/pricing/) - 无限 STUN 使用 + 每月 500 MB TURN 带宽、带宽上限、单一地理区域。
  * [ZeroTier](https://www.zerotier.com) - 自由和开源软件管理的虚拟以太网即服务。免费套餐中包含 25 个客户端的无限端对端加密网络。桌面/移动/北美客户端；用于配置自定义路由规则和批准专用网络上的新客户端节点的 Web 界面

**[⬆️ 返回顶部](#目录)**

## 问题跟踪和项目管理

  * [acunote.com](https://www.acunote.com/) - 免费的项目管理和 SCRUM 软件，最多支持 5 名团队成员
  * [AgileHero](https://agilehero.io/) - 一体化项目管理工具。免费套餐包括看板、积压工作、史诗、估计扑克、MCP 服务器、REST API 和 2 个用户的 webhooks。
  * [Archboard](https://getarchboard.app/) - 您的团队和人工智能代理实时编辑的架构图。免费套餐：1 个席位、3 个图表、所有内置节点包以及使用 AI 代理 (MCP) 进行实时编辑。
  * [asana.com](https://asana.com/) - 私人项目与协作者免费使用
  * [Backlog](https://backlog.com) - 您的团队发布出色项目所需的一切都在一个平台上。免费套餐提供 1 个项目和十名用户及 100MB 存储空间。
  * [Basecamp](https://basecamp.com/personal) - 待办事项列表、里程碑管理、类似论坛的消息传递、文件共享和时间跟踪。最多 3 个项目，20 个用户，1GB 存储空间。
  * [bitrix24.com](https://www.bitrix24.com/) - 内联网和项目管理工具。免费套餐有 5GB 存储空间，支持无限用户。
  * [cacoo.com](https://cacoo.com/) - 在线实时图表：流程图、UML、网络图。免费版最多 15 个用户/图表，25 个工作表
  * [clickup.com](https://clickup.com/) - 项目管理。免费，高级版提供云存储。提供移动应用程序和 Git 集成。
  * [Clockify](https://clockify.me) - 时间跟踪器和时间表应用程序，可让您跨项目跟踪工作时间。无限用户，永久免费。
  * [Cloudcraft](https://cloudcraft.co/) - 使用 Cloudcraft 可视化设计器在几分钟内设计专业的架构图，针对 AWS 进行了优化，智能组件也可显示实时数据。免费套餐为单个用户提供无限的私有图表。
  * [Confluence](https://www.atlassian.com/software/confluence) - Atlassian 的内容协作工具，用于帮助团队高效协作和共享知识。免费套餐最多支持 10 个用户。
  * [Crosswork](https://crosswork.app/) - 多功能项目管理平台。免费版最多支持 3 个项目，无限用户，1 GB 存储空间。
  * [diagrams.net](https://app.diagrams.net/) - 本地存储在 Google Drive、OneDrive 或 Dropbox 中的在线图表。所有功能和存储级别均免费
  * [easyretro.io](https://www.easyretro.io/) - 简单直观的冲刺回顾工具。免费套餐有三个公共看板，每个看板每月一个调查。
  * [freedcamp.com](https://freedcamp.com/) - 任务、讨论、里程碑、时间跟踪、日历、文件和密码管理器。免费套餐包含无限项目、用户和文件存储。
  * [GForge](https://gforge.com) - 用于复杂项目的项目管理和问题跟踪工具集，提供本地部署和 SaaS 选项。SaaS 免费套餐为前五个用户提供免费服务，并且对开源项目免费。
  * [gleek.io](https://www.gleek.io) - 面向开发者的免费描述转图表工具。使用您的关键字创建非正式的 UML 类图、对象图或实体关系图。
  * [GraphQL Inspector](https://github.com/marketplace/graphql-inspector) - GraphQL Inspector 输出两个 GraphQL schema 之间的更改列表。每个差异都被精确解释并标记为破坏性、非破坏性或危险。
  * [Helploom](https://helploom.com) - 客户支持软件，在永久免费套餐中提供实时聊天。简单、轻量且美观。设置只需简单的复制粘贴脚本。由开发者构建。
  * [HeyRetro](https://heyretro.io/) - 实时冲刺回顾平台，包括投票、计时器、调查、嘉宾协作和破冰游戏。永久免费套餐包括每月一个看板、匿名调查和访客链接共享。
  * [Hygger](https://hygger.io) - 项目管理平台。免费套餐提供无限用户、项目和看板，以及 100 MB 存储空间。
  * [Ilograph](https://www.ilograph.com/) - 交互式图表，允许用户从多个角度和详细程度查看其基础架构。图表可以用代码表示。免费套餐级有无限的私有图表，最多 3 个查看者。
  * [Jira](https://www.atlassian.com/software/jira) - 高级软件开发项目管理工具，在许多企业环境中使用。免费套餐最多支持 10 个用户。
  * [kan.bn](https://kan.bn/) - 一个功能强大、灵活的看板应用程序，可帮助您组织工作、跟踪进度并交付成果——一切尽在一处。免费套餐最多 1 个用户，无限看板，无限列表，无限卡片。
  * [kanbanflow.com](https://kanbanflow.com/) - 基于看板的项目管理。免费，高级版有更多选项
  * [kanbantool.com](https://kanbantool.com/) - 基于看板的项目管理。免费套餐有两个看板和两个用户，没有附件或文件。
  * [Kitemaker.co](https://kitemaker.co) - 在产品开发过程的所有阶段进行协作，并跟踪 Slack、Discord、Figma 和 Github 上的工作。无限用户，无限空间。免费套餐最多 250 个工作项。
  * [Kiter.app](https://www.kiter.app/) - 让任何人组织他们的求职并跟踪面试、机会和人脉。功能强大的 Web 应用程序和 Chrome 扩展程序。完全免费。
  * [Kumu.io](https://kumu.io/) - 带有动画、装饰、过滤器、聚类、电子表格导入等功能的关系图。免费套餐级允许无限的公共项目。图表大小无限制。为学生提供免费的私人项目。如果您不想将文件公开在网上，可以使用沙盒模式（上传、编辑、下载、丢弃）。
  * [leiga.com](https://www.leiga.com/) - Leiga 是一款使用 AI 自动管理您的项目的 SaaS 产品，帮助您的团队保持专注并释放巨大潜力，确保您的项目按计划进行。免费版最多支持 10 个用户，20 个自定义字段，2GB 存储空间，AI 视频录制限制为 5 分钟/视频，自动化运行为 20 次/用户/月。
  * [Linear](https://linear.app/) - 具有简化界面的问题跟踪器。无限成员免费，文件上传大小最多 10MB，250 个问题（不包括归档）
  * [Lucidchart](https://www.lucidchart.com/) - 具有协作功能的在线图表工具。免费套餐包含三个可编辑文档、100 个专业模板和基本协作功能。
  * [MeisterTask](https://www.meistertask.com/) - 面向团队的在线任务管理。免费版最多 3 个项目和无限项目成员。
  * [myspec.dev](https://myspec.dev/) - 规范驱动开发 (SDD) 架构师工具，可采访开发人员并通过 MCP 服务器集成生成结构化的 4 文件规范包。免费套餐涵盖 20 个项目和 100 个规范文件。
  * [nTask](https://www.ntaskmanager.com/) - 项目管理软件，使您的团队能够协作、规划、分析和管理日常任务。基本版永久免费，包含 100 MB 存储空间和五个用户/团队。无限工作区、会议、任务分配、时间表和问题跟踪。
  * [Plane](https://plane.so/) - Plane 是一个简单、可扩展的开源项目和产品管理工具。无限成员免费，文件上传大小最多 5MB，1000 个问题。
  * [planitpoker.com](https://www.planitpoker.com/) - 免费在线计划扑克（估算工具）
  * [point.poker](https://www.point.poker/) - 在线计划扑克（基于共识的估算工具）。对无限用户、团队、会话、轮次和投票免费。您无需注册。
  * [Pulse.red](https://pulse.red) - 免费的简约时间跟踪器和项目时间表应用程序。
  * [ScrumFast](https://www.scrumfast.com) - 界面非常直观的 Scrum 看板，最多 5 个用户免费。
  * [Sflow](https://sflow.io) - sflow.io 是一款为敏捷软件开发、营销、销售和客户支持而构建的项目管理工具，特别适用于外包和跨组织协作项目。免费套餐最多 3 个项目和 5 名成员。
  * [Shake](https://www.shakebugs.com/) - 适用于移动应用的应用内错误报告和反馈工具。免费套餐，每个应用/每月 10 个错误报告。
  * [Shortcut](https://shortcut.com/) - 项目管理平台。最多 10 个用户永久免费。
  * [Suggix](https://www.suggix.com/) - 反馈、路线图和变更日志工具；免费套餐具有无限的路线图和变更日志功能，加上 1 个反馈板、100 个反馈帖子、1 名管理员和无限的最终用户。
  * [taiga.io](https://taiga.io/) - 面向初创公司和敏捷开发者的项目管理平台，对开源免费
  * [taskade.com](https://www.taskade.com/) - 实时协作任务列表和团队大纲。免费套餐有一个工作区，包含无限任务和项目；1GB 文件存储；1 周项目历史；每次视频会议 5 名参与者。
  * [teamwork.com](https://teamwork.com/) - 项目管理和团队聊天。五个用户和两个项目免费。提供高级计划。
  * [teleretro.com](https://www.teleretro.com/) - 带有破冰游戏、gif 和表情符号的简单有趣的回顾工具。免费套餐包括三次回顾和无限成员。
  * [Tenzu](https://tenzu.net/) - 面向敏捷团队的轻量级项目管理工具。SaaS 依赖免费贡献；用户可以始终选择捐赠 0，没有功能付费墙 {[更多详情](https://tenzu.net/pricing/)}
  * [titanapps.io](https://titanapps.io/) - 适用于 Jira 和 monday.com 的生产力工具，在问题/任务中提供结构化清单、模板和审批。为小团队提供免费套餐。
  * [todoist.com](https://todoist.com/) - 协作和个人任务管理。免费套餐有：5 个活动项目，项目中五个用户，最大 5MB 的文件上传，三个过滤器和一周的活动历史。
  * [Toggl](https://toggl.com/) - 提供两个免费的生产力工具。[Toggl Track](https://toggl.com/track/) 用于时间管理和跟踪应用程序，免费套餐提供专为自由职业者设计的无缝时间跟踪和报告。它具有无限的跟踪记录、项目、客户、标签、报告等。以及 [Toggl Plan](https://toggl.com/plan/) 用于任务规划，免费套餐为独立开发者提供无限任务、里程碑和时间线。
  * [trello.com](https://trello.com/) - 基于看板的项目管理。无限个人看板，10 个团队看板。
  * [Tweek](https://tweek.so/) - 简单的每周待办日历和任务管理。
  * [UserJot](https://userjot.com) - 实时聊天、反馈板、路线图和变更日志，以便您的客户所说的一切都能传达给构建您产品的人员和代理。免费套餐：无限帖子、无限用户、3 个管理员角色、2 个反馈板、路线图、变更日志。
  * [Wikifactory](https://wikifactory.com/) - 包含项目、版本控制系统和问题的产品设计服务。免费套餐提供无限项目和协作者以及 3GB 存储空间。
  * [Yodiz](https://www.yodiz.com/) - 敏捷开发和问题跟踪。最多 3 个用户免费，无限项目。
  * [YouTrack](https://www.jetbrains.com/youtrack/buy/#edition=incloud) - 为 FOSS 项目和私人项目提供免费的托管 YouTrack（InCloud）（三个用户免费）。包括时间跟踪和敏捷看板
  * [zenhub.com](https://www.zenhub.com) - GitHub 内部唯一的项目管理解决方案。对公共仓库、OSS 和非营利组织免费
  * [zenkit.com](https://zenkit.com) - 项目管理和协作工具。最多 5 名成员免费，5 GB 附件。
  * [Zube](https://zube.io) - 项目管理，免费套餐支持 4 个项目和 4 个用户。提供 GitHub 集成。

**[⬆️ 返回顶部](#目录)**

## 存储和媒体处理

  * [AndroidFileHost](https://androidfilehost.com/) - 免费文件共享平台，具有无限速度、带宽、文件数、下载数等。主要针对 Android 开发相关文件，如 APK 构建、自定义 ROM 和修改等。但似乎也接受任何其他文件。
  * [anon.li Drop](https://anon.li/drop) - 零知识 E2EE 文件共享，具有客户端 AES-256-GCM 加密和零服务器端数据访问。通过网站、CLI 或 API 免费上传最大 5GB 的文件，最长有效期为 3 天。
  * [borgbase.com](https://www.borgbase.com/) - 为 Borg Backup 提供简单安全的异地备份托管。10 GB 免费备份空间和两个仓库。
  * [cloudinary.com](https://cloudinary.com/) - 面向网站和应用程序的图像上传、强大的操作、存储和交付，提供 Ruby、Python、Java、PHP、Objective-C 等更多库。免费套餐级包括每月 25 个积分。一个积分等于 1,000 次图像转换、1 GB 存储或 1 GB CDN 使用量。
  * [degoo.com](https://degoo.com/) - 基于 AI 的云存储，免费高达 20 GB，三台设备，5 GB 推荐奖励（90 天账户不活动期）。
  * [dlvr.sh](https://dlvr.sh/) - 代理和自动化的临时文件传送。免费套餐包括每 24 小时 10 次交付，可访问 API、MCP 和 CLI。
  * [Dropshare](https://dropsha.re) - 零知识文件共享。端到端加密文件共享，采用 AES-256-GCM 加密、客户端处理和零服务器端数据访问。免费上传最大 1GB 的文件，无数据收集。
  * [embed.ly](https://embed.ly/) - 提供用于在网页中嵌入媒体、响应式图像缩放和从网页提取元素的 API。免费版最多支持 5,000 个 URL/月，速率为 15 个请求/秒
  * [Ente](https://ente.io/) - Ente 是一个端到端加密的云，用于存储照片、视频和 2FA 密钥。也可以自托管，还有慷慨的永久免费套餐级 10GB。对于免费套餐级用户，只保留数据的单个副本。
  * [file.cafe](https://file.cafe/) - 无需账户即可免费上传每个文件最多 20 GB；文件将在 7 天后删除，如果是免费账户则在 30 天后删除。用于从终端或 CI 上传的开源 CLI。
  * [FileShot.io](https://fileshot.io) - 零知识加密文件共享。AES-256-GCM 浏览器端加密确保文件在上传前在浏览器中加密。发送者或接收者都不需要账户。可自托管（MIT 开源）。免费套餐级包括无限上传，无文件大小限制。
  * [file.io](https://www.file.io) - 2 GB 文件存储空间。文件在一次下载后自动删除。使用 REST API 与存储交互。速率限制为每分钟一个请求。
  * [freetools.site](https://freetools.site/) - 免费在线工具。转换或编辑文档、图像、音频、视频等。
  * [getpantry.cloud](https://getpantry.cloud/) - 一个简单的 JSON 数据存储 API，非常适合个人项目、黑客马拉松和移动应用！
  * [GoFile.io](https://gofile.io/) - 免费文件共享和存储平台，可以通过基于 Web 的 UI 和 API 使用。无限文件大小、带宽、下载次数等。但是当文件变为非活动状态（超过十天没有下载）时，它将被删除。
  * [gumlet.com](https://www.gumlet.com/) - 通过 CDN 进行图像和视频托管、处理和流式传输。提供慷慨的免费套餐级，视频每月 250 GB，图像每月 30 GB。
  * [icedrive.net](https://www.icedrive.net/) - 简单的云存储服务。10 GB 免费存储
  * [image-charts.com](https://www.image-charts.com/) - 无限图像图表生成，带有水印
  * [ImageEngine](https://imageengine.io/) - ImageEngine 是一个易于使用的全球图像 CDN。60 秒内完成设置。支持 AVIF 和 JPEGXL，提供 WordPress、Magento、React、Vue 插件等。点击[此处](https://imageengine.io/developer-program/)申请您的免费开发者账户。
  * [imagekit.io](https://imagekit.io) - 图像 CDN，具有自动优化、实时转换和存储功能，您可以在几分钟内与现有设置集成。免费套餐包括每月高达 20GB 的带宽。
  * [ImgBB](https://imgbb.com/) - ImgBB 是一项无限图像托管服务。将图像拖放到屏幕上的任何位置。每个图像限制 32 MB。上传图像后接收直接图像链接、BBCode 和 HTML 缩略图。登录可查看上传历史。
  * [Imgbot](https://github.com/marketplace/imgbot) - Imgbot 是一个友好的机器人，可优化您的图像并节省您的时间。优化后的图像意味着在不牺牲质量的情况下减小文件大小。对开源免费。
  * [imgen](https://www.jitbit.com/imgen/) - 用于 opengraph 图像的即时图像生成 API（背景上的文本、标志），免费，无水印，CDN
  * [imgix](https://www.imgix.com/) - 图像缓存、管理和 CDN。免费套餐包括 1000 张原始图像、无限转换和 100 GB 带宽
  * [imgduck.com](https://imgduck.com/) - 极简且快速的图像托管服务，具有直接链接和 API 支持。免费套餐提供 1GB 存储空间和每月无限请求
  * [internxt.com](https://internxt.com) - Internxt Drive 是一项基于绝对隐私和不妥协安全性的零知识文件存储服务。注册即可免费获得 10 GB，永久有效！
  * [kraken.io](https://kraken.io/) - 作为服务的网站性能图像优化，免费套餐最大文件大小为 1 MB
  * [LibreQR](https://libreqr.com) - 专注于隐私和无跟踪的免费二维码生成器。免费使用，无数据收集。
  * [MConverter](https://mconverter.eu/) - 批量转换文件。支持多种格式，包括 [AVIF](https://mconverter.eu/convert/to/avif/) 和 JXL。从视频中提取图像帧。压缩 PDF。每 24 小时免费转换 15 个文件，每个文件最大 100 MB，每批处理 8 个。
  * [nitropack.io](https://nitropack.io/) - 通过完整的前端优化（缓存、图像和代码优化、CDN）自动加速您的网站。每月最多 5,000 次页面浏览免费
  * [npoint.io](https://www.npoint.io/) - 带有协作 schema 编辑的 JSON 存储
  * [MantleDB](https://mantledb.sh) - 用于脚本和小型应用程序的匿名 JSON 存储。无需注册；使用 Master AID 进行更新，使用只读 RID 进行公共获取。免费套餐级包括 1 个存储桶（1MB 限制），具有 72 小时不活动清除策略。
  * [We.Team](https://www.we.team/en) - 从一处加密、共享、复制和移动所有云存储文件。基本计划提供无限制的文件传输，最大 250 MB。文件大小并允许五个加密文件
  * [packagecloud.io](https://packagecloud.io/) - 适用于 YUM、APT、RubyGem 和 PyPI 的托管包仓库。可通过请求获得有限的免费套餐和开源计划
  * [pcloud.com](https://www.pcloud.com/) - 云存储服务。高达 10 GB 的免费存储
  * [Pinata IPFS](https://pinata.cloud) - Pinata 是在 IPFS 上上传和管理文件的最简单方法。我们友好的用户界面和 IPFS API 使 Pinata 成为平台、创作者和收藏家最简单的 IPFS 固定服务。1 GB 免费存储空间，以及对 API 的访问权限。
  * [plot.ly](https://plot.ly/) - 绘制和分享您的数据。免费套餐级包括无限公共文件和十个私有文件
  * [podio.com](https://podio.com/) - 您可以与最多五人的团队一起使用 Podio 并试用基本计划的功能，用户管理除外
  * [Proton Drive](https://proton.me/drive) - 用于文件和重要文档的超安全云存储。免费套餐提供 5gb 存储空间。
  * [QRdx](https://qrdx.dev) - 免费的开源 QR 代码生成器，以及无需密钥的图像 API（SVG、PNG、WebP 或 EPS）。免费：无需账户即可无限量静态 QR 码，图像 API 每分钟最多 300 个请求，免费账户可提供 10 个带扫描分析功能的动态 QR 码。
  * [QRtracer](https://qrtracer.io) - 免费二维码生成器，内置扫描分析、批量生成和品牌定制，专注于可靠性，没有任何广告。
  * [QuickChart](https://quickchart.io) - 生成可嵌入的图像图表、图形和二维码
  * [redbooth.com](https://redbooth.com) - P2P 文件同步，最多 2 个用户免费
  * [resmush.it](https://resmush.it) - reSmush.it 是一个提供图像优化的免费 API。reSmush.it 已在最常见的 CMS 上实现，如 WordPress、Drupal 或 Magento。reSmush.it 是使用最广泛的图像优化 API，已处理超过 70 亿张图像，并且仍然免费。
  * [Rixl](https://rixl.com) - 视频、图像和源媒体基础设施 API，具有自适应 HLS 转码、自动优化、分析和多语言 SDK。免费套餐（0 美元/月）包括 50 GB 视频存储、1 GB 图像存储、最多 3 名团队成员以及每小时 100 次 API 调用。
  * [sirv.com](https://sirv.com/) - 智能图像 CDN，具有即时图像优化和调整大小功能。免费套餐级包括 500 MB 存储空间和 2 GB 带宽。
  * [SlingSite](https://slingsite.github.io) - 创建所有优化版本的图像和视频。免费。批量处理。对于每个图像，您获得以下格式：AVIF、WEBP 和 JPG，三种选定的分辨率（桌面、平板、移动）。对于视频，您获得：WebM（编解码器 VP9）、MP4（编解码器 HEVC 又名 H.265）和 MP4（编解码器 AVC 又名 H.264）以及第一帧的封面图像。
  * [sync.com](https://www.sync.com/) - 端到端云存储服务。5 GB 免费存储
  * [Tigris](https://www.tigrisdata.com/) - S3 兼容的对象存储，无出口费用。免费套餐包括 5 GB 存储空间、每月 10,000 个写入请求和 100,000 个读取请求，无需使用卡。
  * [tinypng.com](https://tinypng.com/) - 压缩和调整 PNG 和 JPEG 图像大小的 API，每月免费提供 500 次压缩
  * [transloadit.com](https://transloadit.com/) - 处理文件上传和视频、音频、图像、文档的编码。通过 GitHub Student Developer Pack 为开源、慈善机构和学生免费。商业应用程序获得 2 GB 免费试驾
  * [twicpics.com](https://www.twicpics.com) - 响应式图像即服务。它提供图像 CDN、媒体处理 API 和前端库来自动化图像优化。该服务对每月高达 3GB 的流量免费。
  * [uploadcare.com](https://uploadcare.com/hub/developers/) - Uploadcare 为媒体管道提供基于尖端算法的终极工具包。所有功能对开发者完全免费：文件上传 API 和 UI、图像 CDN 和源服务、自适应交付和智能压缩。免费套餐级有 3000 次上传、3 GB 流量和 3 GB 存储。
  * [VaocherApp 二维码生成器](https://www.vaocherapp.com/qr-code-generator) - 轻松为礼品卡、礼品券和促销创建自定义二维码。支持自定义样式、颜色、标志...

**[⬆️ 返回顶部](#目录)**

## 设计和 UI

  * [app.page](https://app.page) - 一个网站构建器，用于应用程序商店要求的登陆、支持和隐私页面。1 个应用程序免费，包括访问所有主题、多语言支持、带有小 app.page 徽章的免费子域和托管。它还具有免费的屏幕截图生成器，无需账户。
  * [Beste](https://beste.co) - 基于 shadcn/ui 块的组合优先网站构建器。免费套餐可让您连接自己的自定义域，包括无限页面、多语言支持、博客、表单和托管。
  * [BoxySVG](https://boxy-svg.com) - 一个免费的可安装 Web 应用程序，用于绘制 SVG 并以 SVG、PNG、JPEG 和其他格式导出。
  * [BrandIcons](https://brandicons.dev) - 网站图标 API。基于人工智能的域名发现，无需图标，甚至无需 Web 服务器。免费套餐包括每月 500,000 个带有归属的请求。
  * [日历图标生成器](https://calendariconsgenerator.app/) - 单击即可生成一整年的唯一图标，完全免费
  * [Canva](https://canva.com) - 免费在线设计工具，用于创建视觉内容。
  * [CodedThemes](https://codedthemes.com/) - 提供精心设计的管理仪表板和 UI 套件，旨在简化和加速现代 Web 开发。
  * [Excalidraw](https://excalidraw.com/) - 一个免费的在线绘图画文档网页，支持免费保存到本地和导出。
  * [figma.com](https://www.figma.com) - 面向团队的在线协作设计工具；免费套餐级包括无限文件和查看者，最多 2 个编辑器和三个项目。
  * [Flows](https://flows.sh/) - 一个完全可定制的产品采用平台，用于构建入职和用户参与体验。每月最多 250 个跟踪用户免费。
  * [JoyDemo](https://joydemo.com) - 为您的网站或应用程序创建交互式且可点击的演示。免费，无限演示和无限观看。
  * [lensdump.com](https://lensdump.com/) - 免费云图像托管。
  * [Logo.dev](https://www.logo.dev) - 拥有 4400 万+品牌的公司标志 API，就像调用 URL 一样简单。前 10,000 次 API 调用免费。
  * [logoapi.sh](https://logoapi.sh/) - 无需密钥或注册的公司徽标 API，是任何域的理想 Clearbit 徽标 API 替代方案，具有 SVG 徽标。每个网站每月 200 万个免费请求。
  * [marvelapp.com](https://marvelapp.com/) - 设计、原型制作和协作，免费套餐限于一个用户和项目。
  * [Mindmup.com](https://www.mindmup.com/) - 无限思维导图免费，并将它们存储在云中。您的思维导图可从任何设备即时随处访问。
  * [Mockplus iDoc](https://www.mockplus.com/idoc) - Mockplus iDoc 是一个强大的设计协作和交接工具。免费套餐包括三个用户和五个项目，提供所有功能。
  * [photopea.com](https://www.photopea.com) - 一个免费的高级在线设计编辑器，具有 Adobe Photoshop UI，支持 PSD、XCF 和 Sketch 格式（Adobe Photoshop、Gimp 和 Sketch App）。
  * [Plasmic](https://www.plasmic.app/) - 一个快速、易于使用、强大的 Web 设计工具和页面构建器，可集成到您的代码库中。构建响应式页面或复杂组件；可选择使用代码扩展；并发布到生产网站和应用程序。
  * [Proto.io](https://www.proto.io) - 无需编码即可创建完全交互式的 UI 原型。免费试用结束后可使用免费套餐级。免费套餐级包括一个用户、一个项目、五个原型、100MB 在线存储和 proto.io 应用程序预览。
  * [Quant Ux](https://quant-ux.com/) - Quant Ux 是一个原型制作和设计工具。- 它完全免费，也是开源的。
  * [Shadcn Studio](https://shadcnstudio.com/theme-editor) - 预览您的主题在不同组件和布局中的变化。
  * [Canva](https://www.canva.com/mockups/) - 创建产品模型，200 个免费模型。
  * [SVGicons.com](https://svgicons.com/) - 免费搜索引擎，可搜索超过 312K 个开源 SVG 图标，其中包含现成的 SVG、React、Vue、HTML 和 CSS 代码。
  * [TeleportHQ](https://teleporthq.io/) - 低代码前端设计与开发平台。TeleportHQ 是协作式前端平台，可即时创建和发布无头静态网站。三个免费项目，无限协作者，免费代码导出。
  * [Umso](https://www.umso.com/) - 为您的初创企业生成、编辑和发布精美的网站和登陆页面，全部无需代码。免费套餐涵盖一个带有主页、博客和免费子域的网站，并带有 Umso 品牌。
  * [Unicorn Platform](https://unicornplatform.com/) - 带托管的轻松着陆页构建器。一个网站免费。
  * [Updrafts.app](https://updrafts.app) - 用于基于 tailwindcss 设计的所见即所得网站构建器。非商业用途免费。
  * [Webflow](https://webflow.com) - 带有动画和网站托管的所见即所得网站构建器。两个项目免费。
  * [Webstudio](https://webstudio.is/) - Webflow 的开源替代品。免费套餐在其域名上提供无限网站。五个带自定义域名的网站。每月一万次页面浏览。2 GB 资产存储。
  * [whimsical.com](https://whimsical.com/) - 协作流程图、线框图、便利贴和思维导图。最多创建 4 个免费看板。
  * [Zeplin](https://zeplin.io/) - 设计师和开发者协作平台。展示设计、资产和样式指南。一个项目免费。
  * [WrapPixel](https://www.wrappixel.com/) - 下载使用 Angular、React、VueJs、NextJS 和 NuxtJS 创建的高质量免费和高级管理仪表板模板！HTML 主题和 UI 套件，让您更快地创建应用程序！
  * [Themeselection](https://themeselection.com/) - 精选的高质量、现代设计、专业且易于使用的免费管理仪表板模板，
  * [AdminMart](https://adminmart.com/) - 使用 Angular、Bootstrap、React、VueJs、NextJS 和 NuxtJS 创建的高质量免费和高级管理仪表板和网站模板！

**[⬆️ 返回顶部](#目录)**

## 地图数据可视化

  * [Clockwork Micro](https://clockworkmicro.com/) - 像发条一样工作的地图工具。每月五万次免费查询（地图瓦片、db2vector、高程）。
  * [Foursquare](https://developer.foursquare.com/) - 来自 Places API 和 Pilgrim SDK 的位置发现、场所搜索和上下文感知内容。
  * [geoapify.com](https://www.geoapify.com/) - 矢量和栅格地图瓦片、地理编码、地点、路线、等时线 API。每天三千次免费请求。
  * [geocod.io](https://www.geocod.io/) - 通过 API 或 CSV 上传进行地理编码。每天两千五百次免费查询。
  * [geocodify.com](https://geocodify.com/) - 通过 API 或 CSV 上传进行地理编码和地理解析。每月 1 万次免费查询。
  * [geojs.io](https://www.geojs.io/) - 高可用性 REST/JSON/JSONP IP 地理位置查找 API。
  * [Geokeo api](https://geokeo.com) - 具有语言校正等功能的地理编码 API。全球覆盖。每天 2,500 次免费查询
  * [graphhopper.com](https://www.graphhopper.com/) - 为路线规划、路线优化、距离矩阵、地理编码和地图匹配提供免费开发者包。
  * [here](https://developer.here.com/) - 用于地图和位置感知应用程序的 API 和 SDK。每月 25 万笔交易免费。
  * [IPGeolocation.io](https://ipgeolocation.io/) - 免费的开发者计划包括每天 1,000 个 API 积分，并允许生产和商业使用。
  * [ipstack](https://ipstack.com/) - 通过 IP 地址定位和识别网站访问者
  * [LatLng](https://www.latlng.work) - 地理编码、反向地理编码、地点、静态地图和矢量地图瓦片 API。免费套餐级包括每天 3,000 次地理编码请求、每天 300 次反向地理编码请求和每天 100 张静态地图图像。
  * [locationiq.com](https://locationiq.com/) - 地理编码、地图和路线 API。每天五千次请求免费。
  * [mapbox.com](https://www.mapbox.com/) - 用于显示地图数据的地图、地理空间服务和 SDK。
  * [mapmira.com](https://mapmira.com/) - 地图图块、地理编码、路线和地图匹配 API。每月免费：25,000 个地图加载、100,000 个原始图块、30,000 个搜索单元、20,000 个路由单元和 10,000 个匹配单元。
  * [mapricot.com](https://mapricot.com/) - 免费地图图块，以及地理编码、地点、路线和 IP 查找 API。每 30 天 250,000 个免费请求。
  * [maps.stamen.com](https://maps.stamen.com/) - 免费地图图块和图块托管。
  * [maptiler.com](https://www.maptiler.com/cloud/) - 矢量地图、地图服务和用于地图可视化的 SDK。免费矢量瓦片，每周更新，提供四种地图样式。
  * [nominatim.org](https://nominatim.org/) - OpenStreetMap 的免费地理编码服务，提供全球地址搜索功能和反向地理编码功能。
  * [opencagedata.com](https://opencagedata.com) - 聚合 OpenStreetMap 和其他开放地理源的地理编码 API。每天两千五百次免费查询。
  * [opengeocoding.com](https://opengeocoding.com) - Rust 中的源可用地理编码器：开放数据上的地址搜索、自动完成和反向地理编码。自行托管或使用托管 API。每月五万次免费查询。
  * [osmnames](https://osmnames.org/) - 地理编码，搜索结果按相关 Wikipedia 页面的受欢迎程度排名。
  * [positionstack](https://positionstack.com/) - 为全球地点和坐标提供免费地理编码。个人使用每月 25,000 次请求。
  * [stadiamaps.com](https://stadiamaps.com/) - 地图图块、路线、导航和其他地理空间 API。每月 200,000 个免费积分，用于非商业使用和测试。
  * [SqlInt](https://sqlint.com)— 浏览器内的 SQL 工作区提供免费工具，包括 JOIN 可视化工具、SQL 格式化程序、CSV/JSON 到 SQL 转换器以及练​​习问题，无需账户或信用卡。
  * [WayMatrix](https://www.waymatrix.io) - 提供北美的旅行持续时间和距离矩阵、方向和等时线 API。免费套餐每月涵盖 25,000 个元素，无需银行卡。
  * [waymorphic.com](https://waymorphic.com/) - 矢量地图图块（OpenMapTiles 架构）、MapLibre 样式、地理编码和反向地理编码 API。无 API 密钥、无请求限制、公平使用政策。

**[⬆️ 返回顶部](#目录)**

## 包构建系统

  * [build.opensuse.org](https://build.opensuse.org/) - 适用于多个发行版（SUSE、EL、Fedora、Debian 等）的包构建服务。
  * [copr.fedorainfracloud.org](https://copr.fedorainfracloud.org) - 适用于 Fedora 和 EL 的基于 Mock 的 RPM 构建服务。
  * [help.launchpad.net](https://help.launchpad.net/Packaging) - Ubuntu 和 Debian 构建服务。

**[⬆️ 返回顶部](#目录)**

## IDE 和代码编辑


  * [Android Studio](https://developer.android.com/studio) - Android Studio 提供最快的工具，用于在各种 Android 设备上构建应用程序。开源 IDE 对所有人免费，是最好的 Android 应用开发工具。适用于 Windows、Mac、Linux，甚至 ChromeOS！
  * [Apache Netbeans](https://netbeans.apache.org/) - 开发环境、工具平台和应用程序框架。
  * [apiary.io](https://apiary.io/) - 协作设计 API，具有即时 API 模拟和生成的文档（无限制 API 蓝图和无限制用户，一个管理员账户和托管文档免费）。
  * [BBEdit](https://www.barebones.com/) - BBEdit 是 macOS 上流行且可扩展的编辑器。免费模式提供[强大的核心功能集](https://www.barebones.com/products/bbedit/comparison.html)，并提供升级到高级功能的途径。
  * [Binder](https://mybinder.org/) - 将 Git 仓库转换为交互式笔记本集合。这是一项免费的公共服务。
  * [BlueJ](https://bluej.org) - 一个专为初学者设计的免费 Java 开发环境，全球数百万人使用。由 Oracle 提供支持，简单的 GUI 帮助初学者。
  * [Brackets](https://brackets.io/) - Brackets 是一款专为 Web 开发而设计的开源文本编辑器。它重量轻、易于使用且高度可定制。
  * [cacher.io](https://www.cacher.io) - 代码片段管理器，带有标签，支持 100 多种编程语言。
  * [cocalc.ai](https://cocalc.ai/) - 云端协同计算。通过浏览器访问完整的 Ubuntu，内置协作和大量预装的数学、科学、数据科学免费软件：Python、LaTeX、Jupyter Notebooks、SageMath、scikitlearn 等。
  * [Code::Blocks](https://codeblocks.org) - 免费的 Fortran 和 C/C++ IDE。开源，可在 Windows、macOS 和 Linux 上运行。
  * [Codeground](https://codeground.ai/) - 适用于 15 种以上语言以及 Postgres、MySQL、MongoDB 和 Redis 的免费浏览器 IDE 和游乐场。可共享的片段、编码采访和云工作空间。免费游乐场无需安装。
  * [codiga.io](https://codiga.io/) - 编码助手，可让您直接在 IDE 中搜索、定义和重用代码片段。对个人和小型组织免费。
  * [Components.studio](https://webcomponents.dev/) - 隔离地编写代码组件，在故事中可视化它们，测试它们，并在 npm 上发布它们。
  * [Eclipse Che](https://www.eclipse.dev/che/) - 面向开发团队的基于 Web 的 Kubernetes 原生 IDE，具有多语言支持。开源和社区驱动。由 Red Hat 托管的在线实例可在 [workspaces.openshift.com](https://workspaces.openshift.com/) 上找到。
  * [ForgeCode](https://forgecode.dev/) - 支持 AI 的结对程序员，适用于 Claude、GPT4 系列、Grok、Deepseek、Gemini 和所有前沿模型。与您的 CLI 原生配合使用，并与任何 IDE 无缝集成。免费套餐级包括基本 AI 模型访问和本地处理。
  * [GetVM](https://getvm.io) - 即时免费的 Linux 和 IDE Chrome 侧边栏。免费套餐级每天包括 5 个 VM。
  * [JDoodle](https://www.jdoodle.com) - 适用于 60 多种编程语言的在线编译器和编辑器，免费套餐支持 REST API 代码编译，每天最多 200 个积分。
  * [jetbrains.com](https://jetbrains.com/products.html) - 生产力工具、IDE 和部署工具（又名 [IntelliJ IDEA](https://www.jetbrains.com/idea/)、[PyCharm](https://www.jetbrains.com/pycharm/) 等）。为学生、教师、开源和用户组提供免费许可证。
  * [JSONPlaceholder](https://jsonplaceholder.typicode.com/) - 一些返回 JSON 格式假数据的 REST API 端点。如果您想在本地运行服务器，源代码也可用。
  * [Lazarus](https://www.lazarus-ide.org/) - Lazarus 是一个兼容 Delphi 的跨平台 IDE，用于快速应用程序开发。
  * [LiveCodes](https://livecodes.io) - 支持 90 多种语言/框架的开源客户端代码游乐场。项目可以保存、导出、共享、同步、部署（到 GitHub Pages）以及嵌入网页中。适合移动设备。可以自托管。免费无限使用。无需账户。
  * [MarsCode](https://www.marscode.com/) - 一个免费的支持 AI 的云 IDE。
  * [micro-jaymock](https://micro-jaymock.now.sh/) - 用于生成假 JSON 数据的微型 API 模拟微服务。
  * [mockaroo](https://mockaroo.com/) - Mockaroo 允许您以 CSV、JSON、SQL 和 Excel 格式生成真实的测试数据。您还可以为后端 API 创建模拟。
  * [Mocklets](https://mocklets.com) - 一个基于 HTTP 的模拟 API 模拟器，帮助模拟 API 以实现更快的并行开发和更全面的测试，提供终身免费套餐级。
  * [OneCompiler](https://onecompiler.com/) - 免费在线编译器，支持 70 多种语言，包括 Java、Python、C++、JavaScript。
  * [OnlineCompiler.io](https://onlinecompiler.io/) - 46 种语言的在线编译器和代码执行 API。该编辑器是免费的，无需登录，免费的 API 计划包括每月 100,000 次运行。
  * [OnlineGDB](https://onlinegdb.com) - 一个免费的在线 IDE，支持 40 多种语言，并预装了大量库；还具有调试选项、标志、教程和问答页面！
  * [pterocos](https://pterocos.eu.org) - 一个面向前端开发者的免费开源基于浏览器的编码环境。使用 VS Code 级编辑器（monaco）编写 html、css 和 js，支持实时预览、scss/typeScript/babel 支持，以及用于调试和建议的 AI 聊天助手。所有项目都保存到本地存储。永久免费——无需账户。
  * [Paiza](https://paiza.cloud/en/) - 在浏览器中开发 Web 应用程序，无需设置任何东西。免费套餐提供一台服务器，24 小时生命周期，每天 4 小时运行时间，2 个 CPU 内核，2 GB RAM 和 1 GB 存储空间。
  * [PHPSandbox](https://phpsandbox.io/) - PHP 在线开发环境
  * [RunMat](https://runmat.com/sandbox) - 浏览器中的 GPU 加速数值计算 IDE。编写和运行 MATLAB 语法 .m 文件，通过 WebAssembly 和 WebGPU 自动实现 GPU 加速。无需安装，无需账户，无许可费。开源运行时，支持 CLI、NPM 包和 Jupyter 内核。
  * [SoloLearn](https://code.sololearn.com) - 一个非常适合运行代码片段的云编程游乐场。支持各种编程语言。运行代码无需注册，但在他们的平台上保存代码时需要注册。还为初学者和中级编码员提供免费课程。
  * [stackblitz.com](https://stackblitz.com/) - 在线/云代码 IDE，用于创建、编辑和部署全栈应用程序。支持任何流行的基于 NodeJs 的前端和后端框架。创建新项目的短链接：[https://node.new](https://node.new)。
  * [Sublime Text](https://www.sublimetext.com/) - Sublime Text 是一个流行、多功能且高度可定制的文本编辑器，用于编码和文本编辑任务。
  * [Visual Studio Code](https://code.visualstudio.com/) - 为构建和调试现代 Web 和云应用程序而重新定义和优化的代码编辑器。由 Microsoft 开发。
  * [Visual Studio Community](https://visualstudio.microsoft.com/vs/community/) - 功能齐全的 IDE，包含数千个扩展、跨平台应用程序开发（适用于 iOS 和 Android 的 Microsoft 扩展可供下载）、桌面、Web 和云开发、多语言支持（C#、C++、JavaScript、Python、PHP 等）。
  * [VSCodium](https://vscodium.com/) - 社区驱动、无遥测/跟踪、自由许可的微软编辑器 VSCode 二进制发行版
  * [wakatime.com](https://wakatime.com/) - 使用文本编辑器插件量化您的编码活动的自我指标，有限计划免费。
  * [Wave Terminal](https://waveterm.dev/) - Wave 是一个开源、跨平台的终端，用于无缝工作流。内联渲染任何内容。保存会话和历史。由开放 Web 标准提供支持。适用于 MacOS 和 Linux。

**[⬆️ 返回顶部](#目录)**

## 分析、事件和统计
  * [A7s](https://a7s.ai/) - AI 代理时代的网络分析，具有独立的人力和 AI 流量跟踪、收入归因、GSC SEO 雷达和远程 MCP 服务器。免费套餐包括 5 个网站、每月 10 万的页面浏览量、未计费的 AI 流量和自定义事件以及永远的每日总计。
  * [amplitude.com](https://amplitude.com/) - 每月 100 万事件，最多 2 个应用程序
  * [AppFit](https://appfit.io) - AppFit 是一个全面的分析和产品管理工具，旨在促进分析和产品更新的无缝跨平台管理。免费套餐包括每月 10,000 个事件、产品日志和每周洞察。
  * [Aptabase](https://aptabase.com) - 开源、注重隐私、简单的移动和桌面应用分析。适用于 Swift、Kotlin、React Native、Flutter、Electron 等许多其他的 SDK。每月最多 20,000 个事件免费。
  * [Avo](https://avo.app/) - 简化的分析发布工作流。单一事实来源跟踪计划、类型安全分析跟踪库、应用内调试器和数据可观测性，以便在发布前捕获所有数据问题。两个工作区成员和 1 小时数据可观测性回溯免费。
  * [Beampipe.io](https://beampipe.io) - Beampipe 是简单、注重隐私的网络分析。最多 5 个域名和每月 1 万次页面浏览免费。
  * [Cabin](https://withcabin.com) - 隐私第一、无 cookie 的网络分析，具有每页碳估算和用于 AI 助手的 MCP 服务器。免费套餐：1 个网站，每月 10,000 浏览量。
  * [Clicky](https://clicky.com) - 网站分析平台。免费套餐为一个网站提供 3000 次浏览分析。
  * [counter.dev](https://counter.dev) - 网络分析变得简单，因此注重隐私。免费或通过捐赠支付您想要的金额。
  * [Datasense](https://usedatasense.com/) - 具有 JavaScript 错误跟踪、目标和收入归因的 Web 分析。免费套餐：1 个站点，每月 5,000 个活动。
  * [DevDome](https://devdome.com) - WordPress 的无 Cookie 网络分析，将人类访问者与机器人和人工智能爬虫分开计数。免费套餐：无限个站点、每月 50,000 次页面浏览、90 天的数据保留。
  * [DocBeacon](https://docbeacon.io) - 安全的文档共享，具有文档跟踪和参与分析功能。免费套餐支持最多 20 个 PDF 文档（最大 10 MB）、10 个联系人，以及每个文档 2 次共享，提供浏览、下载、时间和参与度的基本分析。
  * [Dwh.dev](https://dwh.dev) - 数据云可观测性解决方案（Snowflake）。个人使用免费。
  * [Expensify](https://www.expensify.com/) - 费用报告，免费个人报告审批工作流
  * [Fivetran](https://www.fivetran.com/) - 反向 ETL 和运营分析平台。将数据仓库中的 10 个字段同步到 60 多个 SaaS，例如 Salesforce、Zendesk 或 Amplitude。
  * [getinsights.io](https://getinsights.io) - 注重隐私、无 cookie 的分析，每月最多 3k 事件免费。
  * [Gizmo Analytics](https://gizmoanalytics.io/) - 为管理大量网站的人提供简单分析。手动安装或让 Claude/Cursor 为您完成。每月最多 10k 事件免费。
  * [GoatCounter](https://www.goatcounter.com/) - GoatCounter 是一个开源网络分析平台，可作为托管服务（非商业使用免费）或自托管应用程序使用。它旨在提供易于使用且有意义的注重隐私的网络分析，作为 Google Analytics 或 Matomo 的替代方案。免费套餐级用于非商业用途，包括无限站点、六个月数据保留和每月 100k 页面浏览量。
  * [Google Analytics](https://analytics.google.com/) - Google Analytics
  * [heap.io](https://heap.io) - 自动捕获 iOS 或 Web 应用中的每个用户操作。最多 10K 每月会话免费。
  * [Hightouch](https://hightouch.com/) - Hightouch 是一个反向 ETL 平台，可帮助您将客户数据从数据仓库同步到 CRM、营销和支持工具。免费套餐级为您提供一个要同步数据的目标。
  * [HitKeep](https://hitkeep.com/) - 注重隐私的开源网络和产品分析平台，为 3 个网站、3 名团队成员提供免费云计划、60 天数据保留、人工智能分析、目标、渠道、事件和点击。
  * [Hotjar](https://contentsquare.com/) - 网站分析和报告。免费套餐允许每天 2000 次浏览量。每天一百个快照（最大容量：300）。三张快照热图可保存 365 天。无限的团队成员。此外，在应用程序和独立调查中，还提供带有屏幕截图的反馈小部件。免费套餐允许创建 3 项调查和 3 个反馈小部件，并每月收集 20 个回复。
  * [Lyssna](https://www.lyssna.com/) - 在真人身上测试设计和模型并跟踪访客。免费套餐包括无限制的快速学习、三个席位和 15 个自我招募的测试或调查回复。
  * [Mixpanel](https://mixpanel.com/) - 每月 100,000 个跟踪用户，无限数据历史和席位，美国或欧盟数据驻留
  * [Moesif](https://www.moesif.com) - REST 和 GraphQL 的 API 分析。（免费高达 500,000 API 调用/月）
  * [PostHog](https://posthog.com) - 完整的产品分析套件，每月最多 100 万跟踪事件免费。还提供无限的应用内调查，每月 250 个回复。
  * [Pug](https://pug.sh) - 开源产品分析，具有自动捕获、趋势、渠道、保留、用户流和统一的用户配置文件。免费套餐包括每月 100,000 个事件和 1 年数据保留。
  * [Repohistory](https://repohistory.com) - 用于跟踪 GitHub 仓库流量历史超过 14 天的漂亮仪表板。免费套餐允许用户监控单个仓库的流量。
  * [Row Zero](https://rowzero.com) - 速度极快、互联的电子表格。直接连接到数据数据库、S3 和 API。即时导入、分析、绘制图表并共享数百万行。三本免费（永久）的练习册。
  * [RudderStack](https://rudderstack.com/) - 事件流式传输到 200 多个目的地和数据仓库，以及反向 ETL。附带用于 AI 代理的 MCP 服务器和 CLI。每月 25 万次活动永久免费。
  * [Rybbit](https://rybbit.io) - Google Analytics 的开源和无 cookie 替代品，直观性提高 10 倍。免费套餐有 3,000 个每月事件。
  * [Seline](https://seline.so) - Seline 是一个简单且私密的网站和产品分析工具。无 cookie、轻量级、独立。免费套餐包括每月 3,000 个事件，并提供对我们所有功能的访问，如仪表板、用户旅程、漏斗等。
  * [Spreelytics](https://spreelytics.com) - 隐私第一的网站和产品分析 SaaS，可以追踪您的收入来源。免费套餐：每月 100 万个活动、无限的项目和团队成员，以及大多数所需的功能，如仪表板、目标、漏斗、人工智能爬虫、收入等等。
  * [StatCounter](https://statcounter.com/) - 网站访问者分析。免费套餐用于分析 500 名最近访客。
  * [Stats4U](https://www.stats4u.net/) - 自 2006 年起在波兰运营的访客计数器和网络统计服务。网站所有者选择计数器设计，复制代码并将其粘贴到其网站中；无需账户。免费，无付费计划。隐私第一：Stats4U 不设置 cookie，计数器数据在运营商位于欧盟的自己的服务器上处理。
  * [Statsig](https://statsig.com) - 涵盖分析、功能标记和 A/B 测试的一体化平台。每月最多 100 万计量事件免费。
  * [TraceLog](https://tracelog.io/) - 面向电子商务的 AI 分析。用自然语言询问有关您的分析的问题，获得可操作的建议，并通过 AI 驱动的洞察增加您的收入。每月最多 10k 事件免费。
  * [Trackingplan](https://www.trackingplan.com/) - 自动检测数字分析、营销数据和像素问题，维护最新的跟踪计划，并促进无缝协作。将其部署到具有真实流量的生产环境中，或者无需编写代码即可为回归测试添加分析覆盖范围。
  * [TrackWith Dicloud](https://dicloud.net/trackwith-privacy-focused-analytics/) - 免费的轻量级注重隐私的 Google Analytics 替代品。无限页面浏览量，无限访问者，无限页面热图和目标跟踪。最多 3 个域名免费，每个域名 600 次会话回放。
  * [TruVisits](https://truvisits.app) - 隐私第一的网络和产品分析平台，仅统计人类对机器人的访问，包括目标、渠道、旅程、错误和人工智能助手的 MCP。免费套餐：无限个站点，每月 25,000 次页面浏览，前 30 天为 50,000 次，数据保留 6 个月。
  * [Umami](https://umami.is/) - 简单、快速、注重隐私、开源的 Google Analytics 替代品。

**[⬆️ 返回顶部](#目录)**

## 访问者会话录制

  * [FullStory.com](https://www.fullstory.com) - 每月 1,000 次会话，一个月数据保留和三个用户席位。更多信息[此处](https://help.fullstory.com/hc/en-us/articles/360020623354-FullStory-Free-Edition)。
  * [howuku.com](https://howuku.com) - 跟踪用户交互、参与度和事件。每月最多 5,000 次访问免费
  * [inspectlet.com](https://www.inspectlet.com/) - 一个网站每月 2,500 次会话免费
  * [LogRocket.com](https://www.logrocket.com) - 每月 1,000 次会话，30 天保留期，错误跟踪，实时模式
  * [Microsoft Clarity](https://clarity.microsoft.com/) - 会话录制完全免费，"无流量限制"，无项目限制，无采样
  * [mouseflow.com](https://mouseflow.com/) - 一个网站每月 500 次会话免费
  * [OpenReplay.com](https://www.openreplay.com) - 开源会话回放，带有用于错误重现的开发工具、用于实时支持的实时会话和产品分析套件。每月一千次会话，可访问所有功能，保留 7 天。
  * [Reactflow.com](https://www.reactflow.com/) - 每个站点：每天 1,000 次页面浏览，三个热图，三个小部件，免费错误跟踪
  * [smartlook.com](https://www.smartlook.com/) - 网页和移动应用的免费套餐（每月 1500 次会话），三个热图，一个漏斗，1 个月数据历史
  * [UXtweak.com](https://www.uxtweak.com/) - 录制和观看访问者如何使用您的网站或应用程序。小型项目免费无限时间

**[⬆️ 返回顶部](#目录)**

## 国际手机号码验证 API 和 SDK

  * [CheckThatPhone](https://checkthatphone.com) - 适用于美国和加拿大号码的电话号码验证和运营商查找 API。每月可免费进行 500 次 API 查询（卡已存档）
  * [numverify](https://numverify.com/) - 全球电话号码验证和查找 JSON API。每月 100 次 API 请求
  * [veriphone](https://veriphone.io/) - 全球电话号码验证，免费、快速、可靠的 JSON API。每月 1000 次请求

**[⬆️ 返回顶部](#目录)**

## 支付和账单集成

  * [Adapty.io](https://adapty.io/) - 一站式解决方案，带有开源 SDK，用于将移动应用内订阅集成到 iOS、Android、React Native、Flutter、Unity 或 Web 应用程序。每月收入高达 1 万美元免费。
  * [AllRatesToday](https://allratestoday.com) - 150 多种货币的实时中间市场汇率，提供官方 JavaScript、Python 和 PHP SDK。免费套餐级包括每月 300 次 HTTPS 请求。
  * [Autumn](https://useautumn.com/) - SaaS 计费基础设施：定价模型、权利、使用情况跟踪和结账。免费套餐包括 25,000 个每月计费量、10,000 个客户和 1000 万个 API 请求。
  * [BillDog.io](https://billdog.io/) - 应用内订阅付费墙、A/B 测试、产品分析以及使用适用于 iOS、Android、React Native、Flutter、Unity 和 Web 的 SDK 进行消息传递。免费提供高达 3,000 美元/月的跟踪收入和 100 万次每月分析事件。
  * [Canjean](https://canjean.com/exchange-rate-api) - JSON、CSV 和纯文本格式的 150 多种货币的免费汇率 API，无需 API 密钥或注册。
  * [Churnkey](https://churnkey.co) - 取消流程（开源）、流失指标和订阅业务的收入分析。永久免费。
  * [Currencyapi](https://currencyapi.com) - 免费货币转换和汇率数据 API。每月免费 300 次请求，私人使用每分钟 10 次请求。
  * [CurrencyApi](https://currencyapi.net/) - 法定货币和加密货币的实时汇率，以 JSON 和 XML 格式交付。免费套餐级提供每月 1,250 次 API 请求。
  * [CurrencyFreaks](https://currencyfreaks.com/) - 提供当前和历史货币汇率。提供免费的开发者计划，每月 1000 次请求。
  * [currencylayer](https://currencylayer.com/) - 为您的业务提供可靠的汇率和货币转换，每月 100 次 API 请求免费。
  * [exchangerate-api.com](https://www.exchangerate-api.com) - 一个易于使用的货币转换 JSON API。免费套餐级每天更新一次，限制为每月 1,500 次请求。
  * [FraudLabsPRO](https://www.fraudlabspro.com) - 帮助商家防止付款欺诈和退款。免费微型计划每月可进行 500 次查询。
  * [FxRatesAPI](https://fxratesapi.com) - 提供实时和历史汇率。免费套餐级需要署名。
  * [Moesif API 货币化](https://www.moesif.com/) - 通过基于使用量的计费从 API 产生收入。连接到 Stripe、Chargebee 等。免费套餐级提供每月 30,000 个事件。
  * [ParityVend](https://www.ambeteco.com/ParityVend/) - 根据访问者位置自动调整定价，以在全球扩展您的业务并开拓新市场（购买力平价）。免费套餐包括每月 7,500 次 API 请求。
  * [Qonversion](https://qonversion.io/) - 一体化跨平台订阅管理平台，提供分析、A/B 测试、Apple Search Ads、远程配置和用于优化应用内购买和货币化的增长工具。兼容 iOS、Android、React Native、Flutter、Unity、Cordova、Stripe 和 Web。免费获得每月高达 10,000 美元的跟踪收入。
  * [RevenueCat](https://www.revenuecat.com/) - 用于应用内购买和订阅（iOS 和 Android）的托管后端。跟踪收入高达 2.5 千美元/月免费。
  * [UsageRail](https://usagerail.com/) - API 密钥、速率限制、配额和基于使用情况的付费 API 计费，在您自己的服务器内检查，无需网关。每月最多可免费支付 1,000 美元，每月可处理 100 万个请求。
  * [vatlayer](https://vatlayer.com/) - 即时增值税号验证和欧盟增值税税率 API，每月 100 次 API 请求免费

**[⬆️ 返回顶部](#目录)**

## Docker 相关

  * [Appish](https://appi.sh/) - 只需通过 docker Push 即可托管用于演示的 Docker 容器。免费套餐包括 1 个 2 小时课程的时段。
  * [Container Registry Service](https://container-registry.com/) - 基于 Harbor 的容器管理解决方案。免费套餐级为私有仓库提供 1 GB 存储空间。
  * [Docker Hub](https://hub.docker.com) - 一个免费私有仓库和无限公共仓库，用于构建和存储 Docker 镜像
  * [quay.io](https://quay.io/) - 构建和存储容器镜像，提供无限免费公共仓库
  * [ttl.sh](https://ttl.sh/) - 匿名和临时 Docker 镜像注册表

**[⬆️ 返回顶部](#目录)**

## 开发者博客网站

  * [AyeDot](https://ayedot.com/) - 以现代多媒体短格式迷你博客的形式免费与世界分享您的想法、知识和故事。
  * [BearBlog](https://bearblog.dev/) - 极简主义、基于 Markdown 的博客和网站构建器。
  * [Dev.to](https://dev.to/) - 程序员分享想法并互相帮助成长的地方。
  * [Hashnode](https://hashnode.com/) - 为开发者提供的无忧博客软件！
  * [Medium](https://medium.com/) - 对重要的事情进行更深入的思考。
  * [JustBlogged](https://justblogged.com) - 免费博客平台，支持自定义域名，全球性能快速。

**[⬆️ 返回顶部](#目录)**

## 评论平台

  * [GraphComment](https://graphcomment.com/) - GraphComment 是一个评论平台，可帮助您从网站受众中建立活跃的社区。
  * [IntenseDebate](https://intensedebate.com/) - 功能丰富的评论系统，适用于 WordPress、Tumblr、Blogger 和许多其他网站平台。
  * [Remarkbox](https://www.remarkbox.com/) - 开源托管评论平台，"一个版主在几个域名上，对行为和外观有完全控制权"，支付您能支付的金额
  * [Utterances](https://utteranc.es/) - 基于 GitHub issues 构建的轻量级评论小部件。使用 GitHub issues 进行博客评论、Wiki 页面等！

**[⬆️ 返回顶部](#目录)**

## 截图 API

  * [ApiFlash](https://apiflash.com) - 基于 Aws Lambda 和 Chrome 的截图 API。处理整页、捕获计时和视口尺寸。
  * [microlink.io](https://microlink.io/) - 它将任何网站转化为元标签标准化、美容链接预览、抓取功能或屏幕截图等数据作为服务。每天 50 个请求免费。
  * [PhantomJsCloud](https://PhantomJsCloud.com) - 浏览器自动化和页面渲染。免费套餐级提供每天最多 500 页。自 2017 年以来一直提供免费套餐级。
  * [Ironfang Render](https://ironfang.com/render) - 基于英国的屏幕截图、PDF、图像、QR 代码和剪辑渲染 API，具有可重用模板和签名 URL。每月 250 次免费渲染，无需付款详细信息即可开始。
  * [screenshotbase.com](https://screenshotbase.com) - 每月 300 张免费截图。从任何 URL 截取截图。快速、免费且可扩展。
  * [screenshotlayer.com](https://screenshotlayer.com/) - 捕获任何网站的高度可定制快照。每月 100 张免费快照
  * [screenshotmachine.com](https://www.screenshotmachine.com/) - 每月捕获 100 张快照，png、gif 和 jpg 格式，包括全屏捕获，不仅仅是主页
  * [Screenshot Scout](https://screenshotscout.com/) - 面向开发者的截图 API。一次请求即可从任何 URL 获得干净、生产就绪的截图。免费套餐包括每月 200 张截图，永久有效。
  * [Shotpipe](https://shotpipe.io) - 为静态站点构建的屏幕截图和 Open Graph 图像 API。免费套餐包括每月 100 次渲染，无需卡片。缓存渲染是免费的。
  * [thumbnail.ws](https://thumbnail.ws) - 用于生成网站缩略图的 API。每月 1,000 次免费请求。
  * [localscreenshot](https://localscreenshot.com) - 屏幕截图 API，可将来自 227 个国家/地区的任何公共页面转换为图像或 PDF，并隐藏 cookie 横幅、广告和聊天小部件。还作为 MCP 服务器运行，因此 AI 代理可以自行截取屏幕截图。免费套餐包括每月 50 张屏幕截图，无需卡片。
  * [Shotlane](https://shotlane.dev) - 任何网页的屏幕截图、干净的 Markdown 和 PDF，在当前 Chrome 中呈现。隐藏 cookie 横幅、广告和其他弹出窗口以及更多选项。免费账户每月为您提供 100 个积分，无需银行卡。
  * [ScreenshotEngine](https://www.screenshotengine.com) - 不同的屏幕截图 API，可从单个 GET 请求返回图像、滚动视频、PDF 或自动更新屏幕截图，并具有全页捕获、CSS 选择器捕获和广告/cookie 横幅拦截功能。免费套餐包括每月 50 个屏幕截图，每分钟 5 次请求，无需卡片。

**[⬆️ 返回顶部](#目录)**

## Flutter 相关和无需 Mac 构建 iOS 应用

  * [CodeMagic](https://codemagic.io/) - Codemagic 是一个针对移动应用程序的完全托管和管理的 CI/CD。您可以使用基于 GUI 的 CI/CD 工具来构建、测试和部署。免费套餐提供每月 500 分钟免费时间以及配备 2.3 GHz 和 8 GB RAM 的 Mac Mini 实例。
  * [FlutLab](https://flutlab.io/) - FlutLab 是一个现代化的 Flutter 在线 IDE，是创建、调试和构建跨平台项目的最佳场所。使用 Flutter 构建 iOS（无需 Mac）和 Android 应用程序。
  * [FlutterFlow](https://flutterflow.io/) - FlutterFlow 是一个基于浏览器的拖放界面，用于使用 flutter 构建移动应用程序。

**[⬆️ 返回顶部](#目录)**

## 隐私管理

  * [Concord](https://www.concord.tech/) - 完整的数据隐私平台，包括同意管理、隐私请求处理（DSAR）和数据映射。免费套餐级包括核心同意管理功能，他们还为经过验证的开源项目提供更高级的免费套餐。
  * [Cookiefirst](https://cookiefirst.com/) - Cookie 横幅、审计和多语言同意管理解决方案。免费套餐级提供一次性扫描和单个横幅。
  * [Iubenda](https://www.iubenda.com/) - 隐私和 Cookie 政策以及同意管理。免费套餐级提供有限的隐私和 Cookie 政策以及 Cookie 横幅。
  * [Ketch](https://www.ketch.com/) - 同意管理和隐私框架工具。免费套餐级提供大多数功能，但访问者数量有限。

**[⬆️ 返回顶部](#目录)**

## 其他

  * [BinShare.net](https://binshare.net) - 创建和共享代码或二进制文件。可以作为漂亮的图像共享，例如用于 Twitter / Facebook 帖子，或作为链接共享，例如用于聊天或论坛。
  * [Blynk](https://blynk.io) - 一个带有 API 的 SaaS，用于控制、构建和评估物联网设备。免费开发者计划包含 5 个设备、免费云和数据存储。也提供移动应用程序。
  * [cron-job.org](https://cron-job.org) - 在线定时任务服务。无限数量的任务免费。
  * [Cronhooks](https://cronhooks.io/) - 安排一次性或重复性 webhook。免费套餐允许 5 个临时计划。
  * [FOSSA](https://fossa.com/) - 可扩展的端到端第三方代码管理、许可证合规性和漏洞管理。
  * [Hook Relay](https://www.hookrelay.dev/) - 为您的应用添加 webhook 支持，无需麻烦：为您完成排队、带退避的重试和日志记录。免费套餐每天 100 次交付，14 天保留期，3 个 hook 端点。
  * [newreleases.io](https://newreleases.io/) - 通过电子邮件、Slack、Telegram、Discord 和自定义 webhook 接收来自 GitHub、GitLab、Bitbucket、Python PyPI、Java Maven、Node.js NPM、Node.js Yarn、Ruby Gems、PHP Packagist、.NET NuGet、Rust Cargo 和 Docker Hub 的新版本通知。
  * [PDFMonkey](https://www.pdfmonkey.io/) - 在仪表板中管理 PDF 模板，使用动态数据调用 API，然后下载 PDF。每月提供 20 个免费文档。
  * [Pika 代码截图](https://pika.style/templates/code-image) - 使用扩展程序从代码片段和 VSCode 创建漂亮、可定制的截图。
  * [QuickType.io](https://quicktype.io/) - 快速从 JSON、schema 和 GraphQL 自动生成模型/类/类型/接口和序列化器，以便在任何编程语言中快速安全地处理数据。将 JSON 转换为任何语言中漂亮、类型安全的代码。
  * [readme.com](https://readme.com/) - 漂亮的文档变得简单，对开源免费。
  * [redirect.pizza](https://redirect.pizza/) - 轻松管理带有 HTTPS 支持的重定向。免费套餐包括 10 个源和每月 100,000 次点击。
  * [redirection.io](https://redirection.io/) - 用于管理企业、营销和 SEO 的 HTTP 重定向的 SaaS 工具。
  * [redirs.com](https://www.redirs.com/) — 简单的域名重定向，带有自动 SSL、分析和 URL 路径转发。基本使用免费（最多 5 个域名）。
  * [RedirHub](https://www.redirhub.com/) - API 优先的 URL 重定向基础设施，具有自定义名称服务器、边缘网络、HTTPS 和主动链接监控。免费套餐包括 2 个主机名、每月 10 万次请求、自动 SSL、路径转发和 REST API 访问。
  * [ReqBin](https://reqbin.com/) - 在线发送 HTTP 请求。流行的请求方法包括 GET、POST、PUT、DELETE 和 HEAD。支持标头和令牌身份验证。包括一个基本的登录系统，用于保存您的请求。
  * [Smartcar API](https://smartcar.com) - 汽车 API，用于定位、获取油箱、电池电量、里程表、解锁/锁门等。
  * [Splainly](https://splainly.app) - 制作满足销售和营销需求的产品讲解视频。视频可以免费创建，并且可以下载或保留在 Splainly 上。将应用一个小水印，购买 5 美元即可将其删除。
  * [日出和日落](https://sunrisesunset.io/api/) - 获取给定经度和纬度的日出和日落时间。
  * [superfeedr.com](https://superfeedr.com/) - 实时 PubSubHubbub 兼容订阅源、导出、分析。免费版定制较少
  * [SurveyMonkey.com](https://www.surveymonkey.com) - 创建在线调查。在线分析结果。免费套餐每个调查只允许 10 个问题和 100 个回复。
  * [SYNCDATE](https://syncdate.app) - 双向 Google 日历同步。免费套餐级：2 个账户，无限事件。
  * [Versionfeeds](https://versionfeeds.com) - 您喜爱的软件版本的自定义 RSS 订阅源。在一个订阅源中获取您的编程语言、库或喜爱工具的最新版本。（前 3 个订阅源免费）
  * [Keeper.sh](https://www.keeper.sh) - 日历同步工具，可让您的工作、个人、商务或学生日历保持同步。免费提供最多 2 个日历、3 个连接，并为您的代理或脚本提供读取和修改日历的权限，每天最多可进行 25 个呼叫。

**[⬆️ 返回顶部](#目录)**

## 远程桌面工具

  * [Parsec](https://parsec.app/) - 免费安装在无限数量的设备上（供个人使用），并允许同时最多 20 个连接到单个设备。（非常适合游戏/低延迟工作）
  * [AnyDesk](https://anydesk.com) - 3 台设备免费，会话数量和持续时间无限制
  * [Getscreen.me](https://getscreen.me) - 2 台设备免费，会话数量和持续时间无限制
  * [RemSupp](https://remsupp.com) - 按需支持和永久访问设备（每天 2 次会话免费）
  * [RustDesk](https://rustdesk.com/) - 面向所有人的开源虚拟/远程桌面基础设施！
  * [StarDesk](https://www.stardesk.net) - 免费远程桌面，可在 Windows、macOS、iOS 和 Android 上进行 4K HDR/144fps 流媒体工作和游戏。
  * [DeviceView](https://deviceview.ai) - 直接从浏览器通过点对点 WebRTC 对 Android、iOS、Windows、macOS 和 Linux（包括 Wayland）设备进行无人值守的远程查看和控制，以及自我修复队列的自动化。最多 5 台设备免费。

**[⬆️ 返回顶部](#目录)**

## 其他免费资源

  * [get.localhost.direct](https://get.localhost.direct) - 一个更好的 `*.localhost.direct` 通配符公共 CA 签名 SSL 证书，用于本地主机开发，支持子域名
  * [GitHub Education](https://education.github.com/pack) - 面向学生的免费服务集合。需要注册。
  * [Glob 测试器](https://globster.xyz/) - 一个允许您设计和测试 glob 模式的网站。它还提供学习 glob 模式的资源。
  * [Killer Coda](https://killercoda.com/) - 浏览器中的交互式游乐场，用于学习 Linux、Kubernetes、容器、编程、DevOps、网络
  * [Microsoft 365 开发者计划](https://developer.microsoft.com/microsoft-365/dev-program) - 获取构建 Microsoft 365 平台解决方案所需的免费沙箱、工具和其他资源。订阅是为期 90 天的 [Microsoft 365 E5 订阅](https://www.microsoft.com/microsoft-365/enterprise/e5)（Windows 除外），可续订。如果您在开发中处于活动状态（使用遥测数据和算法衡量），则会续订。
  * [MySQL Visual Explain](https://mysqlexplain.com) - 易于理解的免费 MySQL EXPLAIN 输出可视化工具，用于优化慢查询。
  * [RedHat 开发者计划](https://developers.redhat.com) - 专为开发者提供的 Red Hat 产品免费访问权限，包括 RHEL、OpenShift、CodeReady 等。仅限个人计划。还提供免费电子书供参考。
  * [sandbox.httpsms.com](https://sandbox.httpsms.com) - 免费发送和接收测试 SMS 消息。
  * [SimpleBackups.com](https://simplebackups.com/) - 用于服务器和数据库（MySQL、PostgreSQL、MongoDB）的备份自动化服务，直接存储到云存储提供商（AWS、DigitalOcean 和 Backblaze）。提供 1 个备份的免费套餐。
  * [SimpleRestore](https://simplerestore.io) - 轻松的 MySQL 备份恢复。无需代码或服务器即可将 MySQL 备份恢复到任何远程数据库。
  * [SnapShooter](https://snapshooter.com/) - 适用于 DigitalOcean、AWS、LightSail、Hetzner 和 Exoscale 的备份解决方案，支持直接将数据库、文件系统和应用程序备份到基于 s3 的存储。提供免费套餐，每天为一个资源进行备份。
  * [VPS Snaps](https://vpssnaps.com) - 跨 8 个云提供商的自动服务器备份和快照，存储在您自己的存储桶或 Google Drive 中。免费套餐：1 台服务器，每日备份，无需信用卡。

**[⬆️ 返回顶部](#目录)**
