/**
 * java.util.function.IntUnaryOperator — identity/identity-equivalent stub.
 * In the port, functional interfaces degrade to plain functions; this
 * provides the static factories used by ported code.
 */

export const IntUnaryOperator = {
  identity: () => (i) => i,
};

export default IntUnaryOperator;
