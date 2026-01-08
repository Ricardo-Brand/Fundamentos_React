import DirectSon from './DirectSon'

const DirectFather = (props) => {
    return (
        <div>
            <DirectSon name="Junior" age={20} nerd={true} />
            <DirectSon name="Gabriel" age={17} nerd={false} />
        </div>
    )   
}

export default DirectFather;