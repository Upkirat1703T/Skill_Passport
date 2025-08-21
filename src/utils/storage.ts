export const saveData = (key: string, data: any) => {
  if (data === null) localStorage.removeItem(key);
  else localStorage.setItem(key, JSON.stringify(data));
};

export const loadData = (key: string) => {
  const d = localStorage.getItem(key);
  return d ? JSON.parse(d) : null;
};
