const EvenOrOdd = (props) => {

    return (
        <div> 
            { props.number % 2 === 0 ? 
                <span>Par</span> :
                <span>Impar</span>
            }
        </div>
    )
}

export default EvenOrOdd;