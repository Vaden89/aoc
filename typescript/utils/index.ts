export const readInputFile = async (path: string) => {
  const foo = Bun.file(path)
 
  return await foo.text()
}
