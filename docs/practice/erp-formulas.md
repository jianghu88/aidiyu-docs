# 纱窗ERP公式导出

创品通ERP系统里纱窗产品的公式数据整理。

## 数据来源

- ERP API: https://ytchuangpin.cn
- 已有原始JSON数据文件

## 已完成分类

| 分类 | 产品数 | 状态 |
|------|:-----:|:----:|
| 隐形纱窗 | 15 | ✅ 已导出 |
| 隐形纱窗A款 | 11 | ✅ 已导出 |

## Excel产出

公式计算器 + 汇总表，存放在 `agents/erp/data/reports/` 目录。

### 计算器用法

1. 打开对应分类的 `公式计算器.xlsx`
2. 在 W（宽度）和 H（高度）单元格填入实际尺寸
3. 所有组件的宽、高、数量自动计算
4. 验算值 Sheet 提供三组标准尺寸的参考值

### 格式说明

- 黄色底 FFF2CC：参数输入区
- 深蓝表头 2F5496：分类标题
- 中蓝子表头 5B9BD5：组件列头
- 8色轮换区分不同组件
- 灰色底 F5F5F5：空单元格

## 技术实现

使用 Python + openpyxl，通过 ERP API 拉取最新数据，自动生成带公式的 Excel。

脚本路径：`/tmp/yin_xing_formula_export.py`（可复用的导出脚本）

---

*关联：[纱窗厂与 AI](/ai-low-language/factory-and-ai)*
