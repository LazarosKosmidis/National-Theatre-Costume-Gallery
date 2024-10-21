export function findCostumeById(id, exhibition) {
  if (exhibition.data === undefined) {
    return;
  }
  return exhibition.data.find((costume) => {
    return costume.id === id;
  });
}
