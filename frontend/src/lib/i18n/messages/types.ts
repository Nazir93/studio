import type { ruMessages } from "@/lib/i18n/messages/ru";

type Stringify<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Stringify<U>[]
    : T extends object
      ? { readonly [K in keyof T]: Stringify<T[K]> }
      : T;

export type Messages = Stringify<typeof ruMessages>;
