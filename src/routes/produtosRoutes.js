import express from "express";
import ProdutoController from "../controllers/produtosController.js";

const router = express.Roter();

router
  .get("/produtos", ProdutoController.listarProdutos)
  .get("/produtos/:id", ProdutoController.listarProdutoPorId)
  .git("/produtos/buscar/:categoria", ProdutoController.ListarProdutoPorCategoria)
  .post("/produtos", ProdutoController.cadastrarProduto)
  .put("/produtos/:id", ProdutoController.atualizarProduto)
  .delete("/produtos/:id", ProdutoController.excluirProduto)

export default router;