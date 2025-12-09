import React from "react";
import './app.css'

import Card from './components/layouts/Card'

import First from './components/basics/First'
import WithParameter from './components/basics/WithParameter'
import Fragment from './components/basics/Fragment'
import Random from './components/basics/Random'
import Family from './components/basics/Family'
import MemberFamily from './components/basics/MemberFamily'
import StudentsList from "./components/repetition/StudentsList"
import ProductTable from "./components/repetition/ProductTable";
import EvenOrOdd from "./components/conditional/EvenOrOdd";
import UserInfo from "./components/conditional/UserInfo";

export const App = () => {
    return (
        <div className="App">
            <h1> <strong>Fundamentos React</strong> </h1>

            <div className="Cards">
                <Card title="Conditional Challenge" color="#fa6900ff"> 
                    <EvenOrOdd number={20} />
                    <UserInfo user={{name: 'Ricardo'}} />
                    <UserInfo user={{email: 'ricardo@gmail.com'}} />
                </Card>

                <Card title="Product Table Challenge" color="#a82868ff">
                    <ProductTable></ProductTable>
                </Card>

                <Card title="Repetition Challenge" color="rgba(2, 136, 93, 1)">
                    <StudentsList></StudentsList>
                </Card>

                <Card title="Components with children" color="#910505ff"> 
                    <Family surname="Brandão"> 
                        <MemberFamily name="Ricardo" />
                        <MemberFamily name="Ana"  />
                        <MemberFamily name="Gustavo"  />
                    </Family> 
                </Card>

                <Card title="Random Challenge" color="#640591ff"> 
                    <Random min={1} max={60} />
                </Card>

                <Card title="Fragment Challenge" color="#777712ff"> 
                    <Fragment></Fragment>
                </Card>

                <Card title="WithParameter Challenge" color="#336f0eff"> 
                    <WithParameter
                    title="Componente com Parâmetro"
                    subtitle="Muito Legal!"
                    />
                </Card>

                <Card title="First Component Challenge" color="#186e83ff"> 
                    <First></First>
                </Card>
            </div>
        </div>
    )
}

export default App;