using System;
using System.Runtime.InteropServices;
using System.ComponentModel;

// Maker's graphics validation creates a window. Give only this process tree
// a private, non-interactive desktop. Never switch the user's active desktop.
class IsolatedRuntime {
    [StructLayout(LayoutKind.Sequential, CharSet=CharSet.Unicode)]
    struct Startup {
        public int size;
        public string reserved, desktop, title;
        public int x, y, width, height, charsX, charsY, fill, flags;
        public short show, count;
        public IntPtr data, input, output, error;
    }
    struct Child { public IntPtr process, thread; public int pid, tid; }
    [DllImport("user32.dll", CharSet=CharSet.Unicode, SetLastError=true)]
    static extern IntPtr CreateDesktop(string name, IntPtr device, IntPtr mode, int flags, uint access, IntPtr security);
    [DllImport("user32.dll")] static extern bool CloseDesktop(IntPtr desktop);
    [DllImport("kernel32.dll", CharSet=CharSet.Unicode, SetLastError=true)]
    static extern bool CreateProcess(string application, string command, IntPtr process, IntPtr thread, bool inherit, uint flags, IntPtr environment, string cwd, ref Startup startup, out Child child);
    [DllImport("kernel32.dll")] static extern uint WaitForSingleObject(IntPtr handle, uint timeout);
    [DllImport("kernel32.dll")] static extern bool GetExitCodeProcess(IntPtr handle, out int code);
    [DllImport("kernel32.dll")] static extern bool CloseHandle(IntPtr handle);
    [DllImport("kernel32.dll")] static extern IntPtr GetStdHandle(int id);
    static int Main(string[] args) {
        string name = "MakerValidation" + Guid.NewGuid().ToString("N");
        IntPtr desktop = CreateDesktop(name, IntPtr.Zero, IntPtr.Zero, 0, 0x01ff, IntPtr.Zero);
        if (desktop == IntPtr.Zero) throw new Win32Exception();
        try {
            var startup = new Startup { size=Marshal.SizeOf(typeof(Startup)), desktop=name, flags=256,
                input=GetStdHandle(-10), output=GetStdHandle(-11), error=GetStdHandle(-12) };
            Child child;
            string cmd = "\"" + string.Join("\" \"", args) + "\"";
            if (!CreateProcess(args[0], cmd, IntPtr.Zero, IntPtr.Zero, true, 0x08000000, IntPtr.Zero, null, ref startup, out child))
                throw new Win32Exception();
            CloseHandle(child.thread);
            WaitForSingleObject(child.process, uint.MaxValue);
            int code;
            GetExitCodeProcess(child.process, out code);
            CloseHandle(child.process);
            return code;
        } finally { CloseDesktop(desktop); }
    }
}
