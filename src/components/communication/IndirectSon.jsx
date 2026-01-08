const IndirectSon = (props) => {
    const min = 15;
    const max = 70;
    const randomAge = parseInt(Math.random() * (max - min)) + min;
    const randomNerd = Math.random() > 0.5;
    return (
        <div>
            <div>
                Filho
            </div>
            <button onClick={
                function (e) {
                    props.whenToClick('João', randomAge, randomNerd);
                }
            }>
                Fornecer Informações
            </button>
        </div>
    )
}

export default IndirectSon;