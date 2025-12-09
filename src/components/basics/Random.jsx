export const Random = (props) => {
    const { min, max } = props;
    const randomValue = parseInt(Math.random() * (max - min)) + min;

    return (
        <div>
            <h2>Random Value</h2>
            <p>
                Between {min} and {max} =&gt; <strong>{randomValue}</strong>
            </p>
        </div>
    );
}

export default Random;