# Git Ref Digest

把两个 git ref 变成一份能快速扫读的变更摘要。

它适合快速 review、发布前检查，以及那种“到底改了什么”的场景。

英文版请见 [README.md](./README.md)。

## 为什么维护者会用它

`git-ref-digest` 给开源维护者提供一个本地、确定性的第一轮变更摘要。它不会把仓库内容发送到外部服务，而是基于 git 元数据生成报告，帮助 reviewer 快速看出影响最大的目录、可能的风险，以及接下来应该测什么。

典型场景：

- review 贡献者分支之前先扫一遍影响面
- 从 tag 范围准备 release notes
- 评估一次重构影响了哪些模块
- 合并前决定哪些 smoke tests 最重要
- 给其他维护者写一份快速交接说明

## 它会报告什么

- 改了什么
- 影响了哪些模块或目录
- 可能的风险点
- 接下来建议测什么
- 两个 ref 之间的提交轨迹
- 文件状态分布

## 用法

```bash
npm install
npm start -- main HEAD
```

示例：

```bash
node git-ref-digest.mjs main HEAD
node git-ref-digest.mjs origin/main feature/login-flow
node git-ref-digest.mjs v1.2.0 HEAD --json
node git-ref-digest.mjs main HEAD --cwd /path/to/repo
```

也可以在本地 link 后通过 package binary 使用：

```bash
npm link
git-ref-digest main HEAD
```

## 输出结构

- `Quick Take` 先给最高信号的结论
- `Overview` 展示原始 diff stat
- `Change Mix` 展示新增、修改、重命名、删除的数量
- `Commit Trail` 展示范围内的提交
- `Impacted Modules` 按目录聚类，方便快速看影响面
- `Possible Risks` 和 `Suggested Tests` 都是本地规则，容易继续扩展

## 更多

- [维护者使用场景](docs/maintainer-use-cases.md)
- [Codex for OSS 申请说明草稿](docs/openai-codex-for-oss-application.md)
- [规则说明](docs/rules.md)
- [如何阅读摘要](docs/reading-the-report.md)
- [Roadmap](ROADMAP.md)
- [Changelog](CHANGELOG.md)
- [Security policy](SECURITY.md)
- [示例摘要](examples/sample-digest.md)
- [示例 Quick Take](examples/sample-quick-take.md)

## 为什么有用

这个工具专门为快速 review 和发版准备而做，全部在本地完成，不依赖外部服务。

## 项目状态

这是一个早期开源维护者工具。当前版本聚焦本地、确定性的摘要；后续会补充更丰富的规则包、CI 示例，以及在保持 local-first 工作流前提下的可选 AI 辅助解释。

欢迎贡献。请看 [CONTRIBUTING.md](CONTRIBUTING.md) 了解本地开发、issue 建议，以及目前最有帮助的改进方向。
