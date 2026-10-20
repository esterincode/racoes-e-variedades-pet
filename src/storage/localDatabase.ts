// Prefixo para não misturar os nossos dados com outros sites
const DB_PREFIX = '@petshop-erp:';

export const LocalDatabase = {
  // Ler todos os itens de uma categoria (ex: todos os produtos)
  getAll: <T>(collection: string): T[] => {
    const data = localStorage.getItem(`${DB_PREFIX}${collection}`);
    return data ? JSON.parse(data) : [];
  },

  // Guardar a lista completa na memória
  saveAll: <T>(collection: string, data: T[]) => {
    localStorage.setItem(`${DB_PREFIX}${collection}`, JSON.stringify(data));
  },

  // Inserir apenas um novo item
  insert: <T extends { id: string }>(collection: string, item: T) => {
    const all = LocalDatabase.getAll<T>(collection);
    all.push(item);
    LocalDatabase.saveAll(collection, all);
  },

  // Atualizar um item que já existe (usando o ID)
  update: <T extends { id: string }>(collection: string, item: T) => {
    const all = LocalDatabase.getAll<T>(collection);
    const index = all.findIndex(i => i.id === item.id);
    if (index !== -1) {
      all[index] = item;
      LocalDatabase.saveAll(collection, all);
    }
  },

  // Apagar um item
  remove: (collection: string, id: string) => {
    const all = LocalDatabase.getAll<{ id: string }>(collection);
    const filtered = all.filter(i => i.id !== id);
    LocalDatabase.saveAll(collection, filtered);
  }
};