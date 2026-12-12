/** com.google.inject.AbstractModule — Guice module base. */
export class AbstractModule {
  configure() {}
  bind(source) {
    return {
      to: () => ({
        toInstance: () => ({ in: () => ({}) }),
        toConstructor: () => ({ in: () => ({}) }),
        toProvider: () => ({ in: () => ({}) }),
        annotatedWith: () => ({ to: () => ({ in: () => ({}) }) }),
      }),
      in: () => ({}),
      annotatedWith: () => ({ to: () => ({ in: () => ({}) }) }),
      qualifiedBy: () => ({ annotatedWith: () => ({}) }),
    };
  }
}
export default AbstractModule;
