import { useState } from "react";

const Register2 = ()=> {
const [input, setInput] = useState({
    name:"",
    birth:"",
    country:"",
    bio:""

});

const onChange = (e)=>{
    setInput({
        ...input,
        [e.target.name]:[e.target.value],
        //e.target.name에 들어있는 값으로 key를 설정하겠다
    })
}


/*const onChangeName = (e)=>{
    setInput({
        ...input, //다른 프로퍼티의 값들은 유지할 수 있도록
        name: e.target.value
    });
};
const onChangeBirth = (e) =>{
    setInput({
        ...input, //다른 프로퍼티의 값들은 유지할 수 있도록
        birth: e.target.value
    });
};
const onChangeCountry = (e)=>{
    setInput({
        ...input, //다른 프로퍼티의 값들은 유지할 수 있도록
        country: e.target.value
    });
};
const onChangeBio = (e)=>{
    setInput({
        ...input, //다른 프로퍼티의 값들은 유지할 수 있도록
        bio: e.target.value
    });
};*/

    return (
    <div>
        <div>
            <input name="name" value={input.name} onChange ={onChange}placeholder={"이름"}/>
        </div>
        <div>
            <input name="birth" value={input.birth} onChange={onChange} type="date" />
        </div>
        <div>
            <select name="country" value={input.country} onChange={onChange}>
                <option value="kr">한국</option>
                <option value="us">미국</option>
                <option value="Eng">영국</option>
            </select>
        </div>

        <div>
            <textarea name="bio" value={input.bio} onChange={onChange}/>
            
        </div>
    </div>
    );
};

export default Register2;