import "./Main.css";
//JSX 사용시 주의사항
//1. 중괄호 내부에는 자바스크립트 표현식만 넣을 수 있다(특정한 값으로 나올 수 있는 것)->if, for문 등 안됨
//2. 숫자, 문자열, 배열의 값만 정상적으로 랜더링, 부울린 값은 안됨-> 객체도 랜더링x w점표기법 이용
//3. 모든 태그는 닫혀있어야 한다. 하나만 쓸거면 self-closing 해줘야함
//4. 최상위 태그는 반드시 하나 main 태그 위에 div 태그 안됨

//jsx-> 1. 직접 태그 안에 스타일 지정

const Main = () => {
    const user = {
        name: "남기림",
        isLogin: true,
    };

    if (user.isLogin) {
        return <div className="logout">로그아웃</div>
    }
    else {
        return <div>로그인</div>
    }

    /*return (
    <>

    {user.isLogin ? <div>로그아웃</div> : <div>로그인</div>}
    
    </>
    );*/
    
};

export default Main;