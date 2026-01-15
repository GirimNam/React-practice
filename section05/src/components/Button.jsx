const Button = ({children, text, color = "black"}) => {//구조분해할당을 통해 props를 가져오고 기본값을 설정해야함

    const onClickButton = (e)=>{
        console.log(text);
        console.log(e);
    };
    //이벤터 핸들러는 실행되면서 이벤트 객체를 매개변수에 출력함-> 합성이벤트객체
    
    return <button 
    /*onClick={()=>{
        console.log(text);}}*/
    onClick={onClickButton}
    //onMouseEnter={onClickButton}//이벤트 핸들러-> 익명함수, 컴포넌트 내부에 함수를 만들어서 onClick={함수이름} 형식으로 전달해주면 됨 ()붙이면 안됨(콜백함수처럼)
    style={{color:color}}>
        {text} - {color.toUpperCase()}
        {children}
        </button>;
};



export default Button;