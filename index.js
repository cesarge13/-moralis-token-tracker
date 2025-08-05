import Moralis from 'moralis';
import { EvmChain } from '@moralisweb3/common-evm-utils';

const run = async () => {
  await Moralis.start({
    apiKey: 'YOUR_API_MORALIS', // Reemplaza con tu API Key de Moralis
  });

  const response = await Moralis.EvmApi.token.getTokenTransfers({
    address: 'WALLET FROM BSCSCAN', // ✅ Con checksum correcto
    chain: EvmChain.BSC,
  });

  const transfers = response.raw.result;

  for (const tx of transfers) {
    const value = Number(tx.value) / 1e18;

    if (value > 100000) {
      console.log('🐋 Posible ballena detectada');
    }

    console.log(`TX Hash : ${tx.transaction_hash}`);
    console.log(`De      : ${tx.from_address}`);
    console.log(`Para    : ${tx.to_address}`);
    console.log(`Cantidad: ${value.toFixed(2)} TokenName`);
    console.log(`Fecha   : ${tx.block_timestamp}`);
    console.log('--------------------------------------------------');
  }
};

run();