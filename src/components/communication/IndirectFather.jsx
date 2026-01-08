import IndirectSon from './IndirectSon';
import {useState} from 'react';

const IndirectFather = (props) => {
    const [name, setName] = useState('?');
    const [age, setAge] = useState(0);
    const [nerd, setNerd] = useState(false);

    function ProvideInfo(nameParam, ageParam, nerdParam) {
        setName(nameParam);
        setAge(ageParam);
        setNerd(nerdParam);
       console.log(`Name: ${nameParam}, Age: ${ageParam}, Nerd: ${nerdParam}`);
    }

    return (
        <div>
            <div>
                <span>{name} </span>
                <span><strong>{age} </strong></span>
                <span> {nerd ? 'True' : 'False'}!</span>
            </div>
            <IndirectSon whenToClick={ProvideInfo}> </IndirectSon>
        </div>
    )
}

export default IndirectFather;