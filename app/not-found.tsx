export default function FileNotFound(){
    return(
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-background to-secondary">
            <div className="text-center space-y-6 px-4">
                <div className="text-9xl font-bold text-primary">404</div>
                <h2 className="text-4xl font-bold text-foreground">Oops! File Not Found</h2>
                <p className="text-lg text-muted-foreground max-w-md">
                    Please open the correct link to access the file
                </p>
                <a 
                    href="/" 
                    className="inline-block mt-8 px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors duration-200"
                >
                    Back to Home
                </a>
            </div>
        </div>
    )
}