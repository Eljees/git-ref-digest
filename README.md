# Git Ref Digest

Turn two git refs into a readable change summary.

把两个 git ref 变成一份能快速扫读的变更摘要。

It is built for quick review, release prep, and "what actually changed?" moments.

它适合快速 review、发布前检查，以及那种“到底改了什么”的场景。

## What it reports / 报告内容

- What changed
- Which modules or folders were touched
- Potential risk areas
- What to test next
- Commit trail between the refs
- Change mix by file status

## 它会报告什么

- 改了什么
- 影响了哪些模块或目录
- 可能的风险点
- 接下来建议测什么
- 两个 ref 之间的提交轨迹
- 文件状态分布

## Usage / 用法

```bash
npm install
npm start -- main HEAD
```

Examples:

```bash
node git-ref-digest.mjs main HEAD
node git-ref-digest.mjs origin/main feature/login-flow
node git-ref-digest.mjs v1.2.0 HEAD --json
node git-ref-digest.mjs main HEAD --cwd /path/to/repo
```

## Output Shape / 输出结构

- `Overview` gives the raw diff stat
- `Change Mix` shows how much was added, modified, renamed, or deleted
- `Commit Trail` lists the commits in the range
- `Impacted Modules` groups files by folder so you can scan the blast radius quickly
- `Possible Risks` and `Suggested Tests` are rule-based, local, and easy to extend

- `Overview` 展示原始 diff stat
- `Change Mix` 展示新增、修改、重命名、删除的数量
- `Commit Trail` 展示范围内的提交
- `Impacted Modules` 按目录聚类，方便快速看影响面
- `Possible Risks` 和 `Suggested Tests` 都是本地规则，容易继续扩展

## Why it is useful / 为什么有用

This tool is built for fast review and release prep. It keeps the summary local to the repository so you can inspect the impact of a branch without relying on an external service.

这个工具专门为快速 review 和发版准备而做，全部在本地完成，不依赖外部服务。
