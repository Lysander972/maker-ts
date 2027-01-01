import type { Option } from 'static-oop-for-aot'
export interface GitWorkspace {
  initialize(): void
  remoteProject(root: string): Option<string>
}
