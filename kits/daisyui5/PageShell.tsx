import type { PageShellProps } from "../../src/login/ui-contract";

/** The page around the card. The colours are daisyUI's: `base-200` behind a `base-100` card. */
export function PageShell(props: PageShellProps) {
    const { settings, brand, toolbar, children } = props;

    return (
        <div className="flex min-h-dvh bg-base-200 text-base-content" data-kc-page="">
            <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex min-h-10 items-center justify-end gap-1 px-4 pt-3 print:hidden">
                    {toolbar}
                </div>
                <main className="m-auto w-full max-w-[472px] px-4 pt-6 pb-16">
                    <div
                        className="mb-6 text-center text-2xl leading-tight font-semibold wrap-anywhere [&_img]:mx-auto [&_img]:max-h-16"
                        id="kc-header-wrapper"
                    >
                        {brand}
                    </div>
                    {children}
                </main>
            </div>
            {settings.layout === "split" && settings.sideImageUrl !== undefined && (
                <div
                    className="hidden flex-1 bg-cover bg-center lg:block print:hidden"
                    data-kc-side-image=""
                    aria-hidden="true"
                    style={{ backgroundImage: `url(${JSON.stringify(settings.sideImageUrl)})` }}
                />
            )}
        </div>
    );
}
