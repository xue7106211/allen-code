// JSX与组件
type TokenLabelProps = {
  name: string;
};


/**
 * 函数声明语法：
 * function 函数名(参数) {
 *   函数体
 * }
 */
function TokenLabel({name}: TokenLabelProps) {
  return (
    <div>
    <span> Token </span>
    <strong> {name} </strong>
    </div>
  );
}

function App() {
  return (
    <>
      <TokenLabel name="semantic.bg.primary" />
      <TokenLabel name="semantic.text.primary" />
    </>
  )
}
