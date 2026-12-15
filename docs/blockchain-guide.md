# Guia técnico — NFT ERC-721 na Polygon

## Fluxo de emissão

1. Criar a arte digital e manter o arquivo no diretório `assets/`.
2. Criar o JSON de metadados com nome, descrição, imagem e atributos.
3. Publicar arte e JSON em armazenamento de conteúdo (IPFS) e registrar os CIDs.
4. Implantar `GenesisOfInnovation.sol` em Polygon Amoy.
5. Chamar `mintTo(destinatario, metadataURI)` a partir da conta proprietária do contrato.
6. Consultar `ownerOf(tokenId)` e `tokenURI(tokenId)` para validar a emissão.

## Por que ERC-721?

Cada token tem um identificador único dentro do contrato. Ao contrário de unidades fungíveis, dois NFTs podem representar itens distintos e possuir metadados próprios.

## Testnet versus mainnet

Amoy é destinada a desenvolvimento e testes. Os tokens de faucet não têm valor econômico e a disponibilidade de faucets é variável. Mainnet exige ativos reais para pagar gas. Um resultado de teste não comprova a emissão de um NFT na rede principal.

## Considerações sobre a carteira da DIO

O endereço EVM indicado no enunciado pode receber ativos compatíveis com Polygon, mas a transferência é irreversível e exige gas na rede correspondente. Confirme o endereço e a rede com a DIO antes de executar o mint. O endereço Uptick é tratado separadamente e não é um destino Polygon neste projeto.
