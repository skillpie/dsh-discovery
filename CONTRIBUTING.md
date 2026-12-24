# 贡献指南

欢迎提交 PR 增加或更新 DSH 插件。

## 新增插件

1. 在仓库根目录的 `index.json` 的 `plugins` 数组末尾添加一个插件对象。
2. 尽量复用 `metadata.categories` 中已有分类；只有确实需要时才新增分类，并在 PR 描述里说明。
3. `name` 必须是 npm 包名或唯一插件标识，不能与其他条目重复。
4. 至少提供一个有效版本，`versions[].source.type` 通常是 `npm`。
5. 图标使用可公开访问的 http(s) 图片地址。

## 更新插件

- 修改对应插件的字段，不要删除无关条目。
- 更新版本时修改 `versions`，并同步更新 `repository.url`、`description`、`icon` 等有变化的字段。
- `metadata.sortKeys` 中的 downloads/stars 是索引生成时的快照值，可在更新时同步刷新或由维护者自动化刷新。

## 校验

提交 PR 前请在仓库根目录运行：

```bash
node scripts/validate-index.mjs
```

CI 会运行同一份校验脚本。也可以运行 `npm test`。

## 收录要求

- 插件必须真实可安装，并遵守其依赖的开源许可证。
- 不要提交恶意代码、硬编码密钥、token 或无法公开访问的地址。
- 描述和截图应准确，不夸大功能或冒充其他项目。
- 维护者有权拒绝、下架或修改不符合要求的条目。
