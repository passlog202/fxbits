# 滚动目录 Scrollspy

## 原理（三句话）
1. IntersectionObserver 用 rootMargin 把判定区缩到视口上部一条带，谁进带谁是当前章。
2. 目录 sticky 钉住，高亮靠 .on 类切换左边框与渐变底。
3. 章节 scroll-margin-top 保证点目录跳转不被顶栏遮住。

## 参数
| 参数 | 作用 | 默认 |
|---|---|---|
| 判定带 | rootMargin | `-30% / -60%` |
| 目录宽 | 左栏 | `220px` |

## 避坑
- 章节太短会跳过判定带高亮乱跳，短章合并或调 rootMargin；移动端目录改横排顶栏。
