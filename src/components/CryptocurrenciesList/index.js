import './index.css'
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import CryptocurrencyItem from '../CryptocurrencyItem'

class CryptocurrenciesList extends Component {
  state = {cryptoCurrencyList: [], isLoading: true}

  componentDidMount() {
    this.getCryptoCurrencyDetail()
  }

  getCryptoCurrencyDetail = async () => {
    const response = await fetch(
      ' https://apis.ccbp.in/crypto-currency-converter',
    )
    const data = await response.json()

    const updatedData = data.map(eachInfo => ({
      currencyName: eachInfo.currency_name,
      usdValue: eachInfo.usd_value,
      euroValue: eachInfo.euro_value,
      id: eachInfo.id,
      currencyLogo: eachInfo.currency_logo,
    }))

    this.setState({cryptoCurrencyList: updatedData, isLoading: false})
  }

  render() {
    const {cryptoCurrencyList, isLoading} = this.state
    return isLoading ? (
      <Loader type="Rings" color="#ffffff" height={80} width={80} />
    ) : (
      <div className="crypto-currency-tracker-container">
        <h1 className="heading">Crypto currency Tracker</h1>
        <img
          src="https://assets.ccbp.in/frontend/react-js/cryptocurrency-bg.png"
          alt="cryptocurrency"
          className="crypto-currency-img"
        />
        <div className="crypto-currency-list-container">
          <div className="table-header-container">
            <h2 className="table-header">Coin Type</h2>
            <div className="usd-euro-container">
              <h2 className="table-header">USD</h2>
              <h2 className="table-header">EURO</h2>
            </div>
          </div>
          <ul className="list-container">
            {cryptoCurrencyList.map(eachItem => (
              <CryptocurrencyItem key={eachItem.id} item={eachItem} />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default CryptocurrenciesList
