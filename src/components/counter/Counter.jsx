import React from 'react'
import "./Counter.css"
import Display from './Display'
import Buttons from './Buttons'
import StepForm from './StepForm'

export default class Counter extends React.Component {
    state = {
        number: this.props.startingNumber || 0,
        step: this.props.startingStep || 5,
    }

    inc = () => {
        this.setState({
            number: this.state.number + this.state.step
        })
    }

    dec = () => {
        this.setState({
            number: this.state.number - this.state.step
        })
    }
    
    setStep = (newStep) => {
        this.setState({
           step: newStep
        })
    }

    render(){
        return (
            <div className='Counter'>
                <h2>Counter</h2>
                <Display number={this.state.number} />
                <StepForm step={this.state.step} setStep={this.setStep} />
                <Buttons inc={this.inc} dec={this.dec} />
            </div>
        )
    }
}