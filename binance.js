JavaScript
export default async function handler(req, res) {
  const response = await fetch('https://p2p.binance.com/bapi/c2c/v2/friendly/c2c/adv/search', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      asset: 'USDT',
      fiat: 'VES',
      tradeType: 'BUY',
      rows: 1
    })
  });
  const data = await response.json();
  res.status(200).json(data);
}
