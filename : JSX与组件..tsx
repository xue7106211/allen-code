// JSX与组件

/**
 * 定义 TokenLabel 组件的属性类型
 */
type TokenLabelProps = {
  name: string;
  description?: string;
};

/**
 * 定义 tokens 数组
 */
const tokens = [
  {
    name: "semantic.bg.primary",
    description: "页面主要背景颜色",
  },
  {
    name: "semantic.text.primary",
    description: "交互设计精髓",
  },
];

/**
 * 函数声明语法：
 * function 函数名(参数) {
 *   函数体
 * }
 */
function TokenLabel({ name, description }: TokenLabelProps) {
  return (
    <div>
      <strong> {name} </strong>
      <span> {description ? description : "无描述"} </span>
    </div>
  );
}

/**
 * App 组件
 * -
 * map 逐项取出 tokens 中的对象，把当前对象临时命名为 token，再通过 return 生成一个 TokenLabel；
 * key 用于 React 识别身份，{...token} 用于传递当前对象中的 Props。
 */
function App() {
  return (
    <>
      {tokens.map((token) => {
        return <TokenLabel key={token.name} {...token} />;
      })}
    </>
  );
}
