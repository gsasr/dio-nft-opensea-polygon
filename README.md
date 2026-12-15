# Genesis of Innovation #001 — DIO NFT on Polygon

Projeto educacional da Digital Innovation One (DIO). O contrato ERC-721 foi implantado pelo Remix e o NFT **Genesis of Innovation #001** foi emitido na **Polygon Amoy** em 15 de dezembro de 2026.

[**Ver o NFT #001 no PolygonScan**](https://amoy.polygonscan.com/nft/0xefAC60659D704AE342BF1e246B72609B6961e747/1)

![Arte Genesis of Innovation #001](assets/genesis-of-innovation-001.png)

## Evidências na Polygon Amoy

| Item | Resultado |
| --- | --- |
| Rede | Polygon Amoy (chain ID `80002`) |
| Contrato ERC-721 | [`0xefAC60659D704AE342BF1e246B72609B6961e747`](https://amoy.polygonscan.com/address/0xefAC60659D704AE342BF1e246B72609B6961e747) |
| Transação de deploy | [`0x522bf9002f24c76d17d975bae8775459e30a52638dde1fe14e33e5292bddb4e4`](https://amoy.polygonscan.com/tx/0x522bf9002f24c76d17d975bae8775459e30a52638dde1fe14e33e5292bddb4e4) · bloco `55504040` |
| Transação de mint | [`0x8a7a6d5b270afbd0d1b151d9417a1f16c5c2427dd8bd097e23c461b371482807`](https://amoy.polygonscan.com/tx/0x8a7a6d5b270afbd0d1b151d9417a1f16c5c2427dd8bd097e23c461b371482807) · bloco `55505500` |
| Token ID | [`1`](https://amoy.polygonscan.com/nft/0xefAC60659D704AE342BF1e246B72609B6961e747/1) |
| Carteira que recebeu o mint | `0x657c5e891B465B81EDc9737022bE666E458E976A` |
| CID dos metadados | [`bafkreieqwchfjsvss4spdr5m7vkjphanm7edzxcijyv6e7evcfoal5gjxe`](https://gateway.pinata.cloud/ipfs/bafkreieqwchfjsvss4spdr5m7vkjphanm7edzxcijyv6e7evcfoal5gjxe) |
| CID da arte | [`bafybeibukyeik5v6hkbgsl2hkg5d77b4z4cag63pudxc6bgaok6ubqzsr4`](https://gateway.pinata.cloud/ipfs/bafybeibukyeik5v6hkbgsl2hkg5d77b4z4cag63pudxc6bgaok6ubqzsr4) |

O deploy e o mint têm recibos com status de sucesso. A consulta `tokenURI(1)` retornou a URI IPFS dos metadados da tabela.

## Visão geral

- **Coleção:** Genesis of Innovation
- **Token:** Genesis of Innovation #001
- **Símbolo:** GENESIS
- **Padrão:** ERC-721 (OpenZeppelin Contracts 5)
- **Rede de desenvolvimento:** Polygon Amoy (chain ID `80002`)
- **Arte:** `assets/genesis-of-innovation-001.png`
- **Metadados:** `metadata/metadata.json`
- **Carteira indicada pela DIO (destino Polygon):** `0xA9155F5B6FC993A82346a8ff86EFEf513fc4c096`

## Estrutura

```text
contracts/GenesisOfInnovation.sol  # Contrato ERC-721
metadata/metadata.json             # Metadados do NFT
assets/genesis-of-innovation-001.png # Arte original
scripts/deploy.js                  # Deploy na Polygon Amoy
scripts/mint-to-instructor.js      # Mint opcional para carteira indicada
test/GenesisOfInnovation.js       # Testes automatizados
hardhat.config.js                  # Solidity e rede Amoy
.env.example                       # Modelo de configuração
```

## Requisitos

- Node.js 18 ou superior (recomendado Node 20 LTS)
- npm
- MetaMask ou outra carteira compatível com Polygon Amoy
- POL de teste obtido em faucet oficial, se disponível

## Executar localmente

```bash
npm install
cp .env.example .env
npm test
npm run compile
```

No Windows PowerShell, para copiar o arquivo de ambiente:

```powershell
Copy-Item .env.example .env
```

O `.env` contém dados locais e está no `.gitignore`. Nunca coloque frase-semente, chave privada ou arquivo de carteira no GitHub.

## Publicação na testnet Polygon Amoy

1. Configure a MetaMask para Polygon Amoy (chain ID `80002`).
2. Obtenha apenas tokens POL de teste por um faucet oficial disponível. A disponibilidade pode variar.
3. Preencha `POLYGON_AMOY_RPC_URL` e `DEPLOYER_PRIVATE_KEY` no `.env`. Use uma carteira de desenvolvimento separada, sem fundos reais.
4. Execute `npm run deploy:amoy`.
5. Guarde o endereço do contrato e o hash da transação gerados em `deployment-addresses.json`.
6. Faça upload da imagem e de `metadata/metadata.json` para um serviço IPFS que permita fixação gratuita. Atualize `image` no JSON com o CID real e envie o JSON atualizado. Não use os CIDs de exemplo.
7. Configure `CONTRACT_ADDRESS` e `METADATA_URI` no `.env`.
8. Revise a carteira de destino e execute `npm run mint:amoy` somente se decidir realizar a transação de teste.

**Atenção:** deploy e mint são transações blockchain. Na Amoy, usam POL de teste, não POL com valor monetário. Faucets, pinning IPFS e suporte a testnets podem ter limites ou mudar suas regras. Não há garantia de disponibilidade permanente sem custo.

## OpenSea e a carteira indicada

O token foi emitido na carteira do projeto na Amoy. A publicação na OpenSea e o envio à carteira indicada pela DIO estão pendentes.

- A carteira fornecida no enunciado para Polygon é `0xA9155F5B6FC993A82346a8ff86EFEf513fc4c096`.
- A transferência/mint para esse endereço somente deve ser feita depois de confirmar a rede e o endereço, e de validar a compatibilidade da OpenSea com a rede utilizada.
- Polygon Amoy é uma testnet. A visualização em marketplaces de testnet pode mudar e não equivale à publicação de um ativo na Polygon Mainnet.
- O endereço Uptick informado no desafio pertence a outro ecossistema/rede. Não envie um NFT Polygon para esse endereço sem instruções oficiais específicas de interoperabilidade; este repositório não implementa Uptick.
- Para um NFT visível no marketplace principal da OpenSea na Polygon Mainnet, será necessário usar a rede principal e pagar as taxas de transação correspondentes. Isso não atende à estratégia de custo zero.

## Deploy pelo Remix com MetaMask

1. Abra o contrato no [Remix](https://app.remix.live/). Se usar as importações pelo navegador, troque `@openzeppelin/contracts/` por `@openzeppelin/contracts@5.0.2/` nas três linhas de importação. Essa versão também está fixada no projeto Hardhat.
2. Compile com Solidity `0.8.24` e versão EVM `paris` e o otimizador habilitado com 200 execuções. Em **Deploy & run transactions**, escolha **Browser Extension → MetaMask**. Siga o [guia da Polygon](https://support.polygon.technology/support/solutions/articles/82000907114-how-to-add-the-polygon-amoy-testnet-to-your-wallet) para adicionar Amoy à MetaMask, se necessário.
3. Confirme o chain ID `80002` e o saldo de POL de teste. Faça o deploy de `GenesisOfInnovation` com valor zero e confirme a transação na carteira.
4. Fixe a arte no IPFS e atualize `image` em `metadata/metadata.json` para `ipfs://<CID da imagem>` se enviar o arquivo diretamente, ou use `ipfs://<CID da pasta>/<nome do arquivo>` se enviar uma pasta. Fixe o JSON atualizado e use seu URI IPFS no parâmetro `metadataURI` de `mintTo`.
5. Depois de confirmar o destinatário na rede selecionada, execute `mintTo` e confirme a transação na carteira. Confira `ownerOf(1)` e `tokenURI(1)`, e registre os hashes no explorador.

## Contrato e segurança

O contrato usa `ERC721URIStorage` e `Ownable` da OpenZeppelin. Somente o proprietário do contrato pode chamar `mintTo`. Após a emissão, o NFT segue as regras de transferência ERC-721. O contrato não contém funções administrativas de saque nem lógica de royalties.

Antes de qualquer implantação em mainnet, faça revisão independente do contrato, verifique dependências e confirme o endereço do destinatário. Este projeto é educacional e não constitui auditoria de segurança.

## Links úteis

- [GitHub — repositório do projeto](https://github.com/gsasr/dio-nft-opensea-polygon)
- [Polygon — documentação](https://docs.polygon.technology/)
- [Polygon Amoy Explorer](https://amoy.polygonscan.com/)
- [OpenSea](https://opensea.io/)
- [OpenZeppelin ERC-721](https://docs.openzeppelin.com/contracts/5.x/erc721)
- [Hardhat](https://hardhat.org/docs)

## Aprendizados

- Diferença entre tokens fungíveis e não fungíveis.
- Padrão ERC-721 e identificação única por `tokenId`.
- Papel do smart contract na emissão e transferência de NFTs.
- Separação entre contrato, arte e metadados.
- Uso de IPFS para endereçamento de conteúdo.
- Diferença entre testnet e mainnet e seus impactos de custo.

## Licença

Código sob licença MIT. A arte foi criada para este projeto; consulte `LICENSE` para os termos de uso do material do repositório.
