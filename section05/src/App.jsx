import './App.css'
import Counter  from './components/Counter';
import Bulb from './components/Bulb';
import Register3 from './components/Register3';
import HookExam from './components/HookExam';
/*import Footer from './components/Footer';
import Header from "./components/Header"; //확장자 생략 가능
import Main from './components/Main';
import Button from "./components/Button";*/


function App() {
   //()안에 (인수로) 초기값 저장 + 상태를 변화시키는 함수(상태변화함수)-> 현재 상태를 배열로 반환
  
  //리랜더링 = app 컴포넌트를 다시 호출해서 값을 다시 반환, 랜더링
/*const buttonProps = {
  text: "mail",
  color: "red",
  a: 1,
  b: 2,
  c: 3,
}
<Button {...buttonProps} /> 
<Button text={"cafe"}>
      <Header/>
</Button>
<Button text={"blog"}>
    <div>자식 요소</div> 
</Button>
*/
//buttonProps라는 이름으로 객체를 만들고, 그걸 spread 연산자로 가지고 와서 props 할당
//props 에는 html 요소같은 내용도 줄 수 있음 -> 아래처럼 하면 div 요소가 전달될때 자동으로 children 이라는 이름으로 전달됨
//props에는 header와 같은 컴포넌트도 전달됨, 컴포넌트도 children으로 전달됨
//부모 컴포넌트가 자식 컴포넌트에게 특정한 값을 전달하는 기능: props
  return (
    <>
      <HookExam />
    </>
  );
}

export default App;
