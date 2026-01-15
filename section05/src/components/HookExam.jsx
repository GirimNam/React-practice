//1. 훅은 함수의 컴포넌트이거나 커스텀 훅 내부에서만 호출 가능
//2. 조건부로 훅 호출 안됨(반복문, 조건문 안됨)
//*** 나만의 훅을 커스텀하여 만들 수 있다

import userInput from"./../hooks/userInput";
//반복되는 useState 로직을 단순하게 만들 수 있다



const HookExam = () => {
    const [input, onChange] = userInput();
    const [input2, onChange2] = userInput();   

    return (
        <div>
            <input value={input} onChange={onChange} />
            <input value={input2} onChange={onChange2} />
        </div>
    );

};


export default HookExam;