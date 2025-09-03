// Write your code here
import './index.css'

import {Component} from 'react'

class CoinToss extends Component {
  state = {tossResult: 0, total: 0, heads: 0, tails: 0}

  onClickTossCoin = () => {
    const tossResult = Math.floor(Math.random() * 2)

    if (tossResult === 0) {
      this.setState(prevState => ({
        total: prevState.total + 1,
        heads: prevState.heads + 1,
        tossResult: 0,
      }))
    } else {
      this.setState(prevState => ({
        total: prevState.total + 1,
        tails: prevState.tails + 1,
        tossResult: 1,
      }))
    }
  }

  render() {
    const {total, heads, tails, tossResult} = this.state

    return (
      <div className="bg-container">
        <div className="card-container">
          <h1 className="main-heading">Coin Toss Game</h1>
          <p className="paragraph">Heads (or) Tails</p>
          {tossResult === 0 ? (
            <img
              alt="toss result"
              className="image"
              src="https://assets.ccbp.in/frontend/react-js/heads-img.png"
            />
          ) : (
            <img
              alt="toss result"
              className="image"
              src="https://assets.ccbp.in/frontend/react-js/tails-img.png"
            />
          )}
          <button className="button" onClick={this.onClickTossCoin}>
            Toss Coin
          </button>
          <div className="result">
            <p>Total:{total}</p>
            <p>Heads:{heads}</p>
            <p>Tails:{tails}</p>
          </div>
        </div>
      </div>
    )
  }
}
export default CoinToss
