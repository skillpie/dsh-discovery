#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const indexPath = path.join(root, 'index.json');
const errors = [];
const fail = (message) => errors.push(message);
const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const isNonEmptyString = (value) => typeof value === 'string' && value.trim().length > 0;
const isLocalizedText = (value) =>
  isNonEmptyString(value) ||
  (isObject(value) &&
    Object.hasOwn(value, 'en') &&
    Object.entries(value).every(([language, text]) => /^[a-z]{2,8}(?:-[a-z0-9]{1,8})*$/u.test(language) && isNonEmptyString(text)));
const isHttpUrl = (value) => {
  if (!isNonEmptyString(value)) return false;
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
};

let data;
try {
  data = JSON.parse(await readFile(indexPath, 'utf8'));
} catch (error) {
  console.error(`无法读取或解析 index.json: ${error.message}`);
  process.exit(1);
}

if (!isObject(data)) {
  console.error('index.json 顶层必须是对象');
  process.exit(1);
}
if (data.format !== 1) fail('format 必须为 1');
if (!isNonEmptyString(data.title)) fail('title 必须是非空字符串');
if (!isNonEmptyString(data.description)) fail('description 必须是非空字符串');

const categories = isObject(data.metadata?.categories) ? data.metadata.categories : {};
if (!isObject(data.metadata)) fail('metadata 必须是对象');
if (!isObject(data.metadata?.categories)) fail('metadata.categories 必须是对象');
for (const [id, category] of Object.entries(categories)) {
  if (!isObject(category) || !isLocalizedText(category.title)) {
    fail(`metadata.categories.${id}.title 必须是非空字符串或带 en 的本地化文本`);
  }
}
if (data.metadata?.labels !== undefined && !isObject(data.metadata.labels)) {
  fail('metadata.labels 必须是对象');
}
if (data.metadata?.sortKeys !== undefined) {
  fail('metadata.sortKeys 由部署流程自动生成，不要在 index.json 中保存（下载量/Star 不在本仓库维护）');
}

if (!Array.isArray(data.plugins)) {
  fail('plugins 必须是数组');
}
const plugins = Array.isArray(data.plugins) ? data.plugins : [];
const seenNames = new Set();
const seenNamesLower = new Set();

for (const [index, plugin] of plugins.entries()) {
  const at = `plugins[${index}]`;
  if (!isObject(plugin)) {
    fail(`${at} 必须是对象`);
    continue;
  }
  const label = isNonEmptyString(plugin.name) ? `${at} (${plugin.name})` : at;
  if (!isNonEmptyString(plugin.name)) fail(`${at}.name 必须是非空字符串`);
  if (seenNames.has(plugin.name)) fail(`${label}.name 重复`);
  if (seenNamesLower.has(String(plugin.name).toLowerCase())) fail(`${label}.name 与其他插件大小写不敏感重复`);
  seenNames.add(plugin.name);
  seenNamesLower.add(String(plugin.name).toLowerCase());
  if (!isLocalizedText(plugin.title)) fail(`${label}.title 必须是非空字符串或带 en 的本地化文本`);
  if (!isLocalizedText(plugin.description)) fail(`${label}.description 必须是非空字符串或带 en 的本地化文本`);
  if (!isNonEmptyString(plugin.author)) fail(`${label}.author 必须是非空字符串`);
  if (plugin.icon !== undefined && !isHttpUrl(plugin.icon)) fail(`${label}.icon 必须是 http(s) URL`);
  if (plugin.homepage !== undefined && !isHttpUrl(plugin.homepage)) fail(`${label}.homepage 必须是 http(s) URL`);
  if (!isObject(plugin.repository) || !isHttpUrl(plugin.repository.url)) {
    fail(`${label}.repository.url 必须是 http(s) URL`);
  }
  if (!isObject(plugin.metadata)) {
    fail(`${label}.metadata 必须是对象`);
  } else {
    if (!isNonEmptyString(plugin.metadata.category)) {
      fail(`${label}.metadata.category 必须是非空字符串`);
    } else if (!categories[plugin.metadata.category]) {
      fail(`${label}.metadata.category 引用了未定义的分类: ${plugin.metadata.category}`);
    }
    if (plugin.metadata.keywords !== undefined) {
      if (!Array.isArray(plugin.metadata.keywords) || plugin.metadata.keywords.some((word) => typeof word !== 'string')) {
        fail(`${label}.metadata.keywords 必须是字符串数组`);
      }
    }
    if (plugin.metadata.sortKeys !== undefined) {
      fail(`${label}.metadata.sortKeys 由部署流程自动生成，不要在 index.json 中保存（下载量/Star 不在本仓库维护）`);
    }
  }
  if (plugin.versions !== undefined) {
    fail(`${label}.versions 由部署流程自动生成，不要在 index.json 中保存（版本号不在本仓库维护）`);
  }
}

if (errors.length > 0) {
  console.error(`index.json 校验失败（${errors.length} 项）：`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`index.json 校验通过：${plugins.length} 个插件，${Object.keys(categories).length} 个分类（源数据；版本/下载量/Star 由发布流程补齐）`);
