class Device {
    public id: number = 0;
    public name: string = "";
    public description: string = "";
    public state: number = 0;
    public type: number = 0;
    
    // Tus dos atributos ampliados opcionales
    public ip?: string;
    public mac?: string;
}
