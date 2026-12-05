export interface TaxonomyNode {
  name: string
  children?: TaxonomyNode[]
}

export const TAG_TREE: TaxonomyNode[] = [
  {
    name: '业务',
    children: [
      { name: '主数据管理' },
      {
        name: '供应链管理',
        children: [
          { name: '采购管理' },
          { name: '库存管理' },
          { name: '销售管理' },
        ],
      },
      { name: '生产管理' },
      { name: '质量管理' },
      { name: '财务管理' },
      { name: '人力资源管理' },
      { name: '设备管理' },
      { name: '项目管理' },
      { name: '报表设计' },
    ],
  },
  {
    name: '开发',
    children: [
      { name: '编程语言' },
      { name: '数据库开发' },
      { name: '中间件' },
      { name: '前端与建站' },
      { name: '架构与实现' },
      { name: '工程化与工具' },
      { name: '平台与集成' },
      { name: '测试与质量' },
    ],
  },
  {
    name: '运维',
    children: [
      { name: '监控告警与可观测性' },
      { name: '桌面与用户服务' },
      { name: '基础设施运维' },
      { name: '安全运维' },
      { name: '备份容灾与业务连续性' },
      { name: '资产成本与自动化' },
    ],
  },
]

function flatten(nodes: TaxonomyNode[], parent = ''): string[] {
  return nodes.flatMap((node) => {
    const path = parent ? `${parent}/${node.name}` : node.name
    return [path, ...flatten(node.children || [], path)]
  })
}

export const TAG_ORDER = flatten(TAG_TREE)

export const TAG_ORDER_INDEX = new Map(TAG_ORDER.map((path, index) => [path, index]))
