const CryptocurrencyItem = props => {
  const {item} = props
  const {currencyName, usdValue, euroValue, currencyLogo} = item

  return (
    <div className="currency-item-container">
    <div className="currency-info-container">
    <img src={currencyLogo} alt={currencyName} className="currency-logo"/>
    <p className="currency-name">{currencyName}</p>
    </div>
    <div className="value-container">
    <p className="usd-value">{usdValue}</p>
    <p className="euro-value">{euroValue}</p>
    </div>
    </div>
  )
}

export default CryptocurrencyItem
