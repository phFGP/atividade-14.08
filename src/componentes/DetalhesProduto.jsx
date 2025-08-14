function DetalhesProduto({ produto }) {
    const { nome, preco, descricao } = produto;
  
    return (
      <>
        <h2>{nome}</h2>
        <p>Preço: R$ {preco}</p>
        <p>{descricao}</p>
      </>
    );
  }
  
  export default DetalhesProduto;
  