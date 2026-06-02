# Git Ref Digest

把两个 git ref 变成一份能快速扫读的变更摘要。

它适合快速 review、发布前检查，以及那种“到底改了什么”的场景。

英文版请见 [README.md](./README.md)。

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

## 输出结构

- `Quick Take` 先给最高信号的结论
- `Overview` 展示原始 diff stat
- `Change Mix` 展示新增、修改、重命名、删除的数量
- `Commit Trail` 展示范围内的提交
- `Impacted Modules` 按目录聚类，方便快速看影响面
- `Possible Risks` 和 `Suggested Tests` 都是本地规则，容易继续扩展

## 更多

- [规则说明](docs/rules.md)
- [如何阅读摘要](docs/reading-the-report.md)
- [示例摘要](examples/sample-digest.md)
- [示例 Quick Take](examples/sample-quick-take.md)

## 为什么有用

这个工具专门为快速 review 和发版准备而做，全部在本地完成，不依赖外部服务。
