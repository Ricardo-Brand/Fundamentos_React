import React from 'react'

export default class Mega extends React.Component{
    state = {
        amount: this.props.amount || 7,
        numbers: [],
        error: null
    }

    draw = () => {
        const { amount } = this.state;

        if (amount > 60) {
            this.setState({
                error: "Não é possível gerar mais de 60 números únicos entre 1 e 60",
                numbers: []
            });
            return;
        }

        const pool = Array.from({ length: 60 }, (_, i) => i + 1);

        for (let i = pool.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [pool[i], pool[j]] = [pool[j], pool[i]];
        }

        const numbers = pool
            .slice(0, amount)
            .sort((a, b) => a - b);

        this.setState({ numbers: numbers, error: null });
    }

    render (){
        return (
            <div style={{
                    display: 'flex', 
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    }}
                    >
                <h2><strong>MEGA</strong></h2>
                <label htmlFor="amountInput">Quantidade: </label>
                <input 
                    id="amountInput" 
                    type="number"
                    value={this.state.amount}
                    onChange={e => this.setState({ amount: +e.target.value })}
                />
                <button onClick={this.draw}>Sortear números</button>
                
                {this.state.error && (
                    <p style={{ color: 'red', marginTop: '10px' }}>
                        {this.state.error}
                    </p>
                )}

                {
                    this.state.numbers.length > 0 && 
                    <div>
                        <h2>Números Sorteados:</h2>
                        <ul style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: '10px',
                                listStyle: 'none',
                                padding: 0,
                                margin: 0,
                                justifyContent: 'center'
                            }}
                        >
                            {this.state.numbers.map(n => 
                                <li 
                                    key={n} 
                                    style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '50%',
                                        background: '#ddd',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontWeight: 'bold'
                                    }}
                                >
                                    {n}
                                </li>
                            )}
                        </ul>
                    </div>
                }
            </div>
        )
    }
}