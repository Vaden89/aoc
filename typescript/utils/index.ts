export const readInputFile = async (path: string): Promise<string> => {
  const foo = Bun.file(path)
 
  return await foo.text()
}
